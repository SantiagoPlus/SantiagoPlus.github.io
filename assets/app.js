(() => {
  "use strict";
  const { categories, notes } = window.PortalContent;
  const params = new URLSearchParams(location.search);
  const category = categories.some((item) => item.id === params.get("tema")) ? params.get("tema") : "";
  const topicLabel = (id) => categories.find((item) => item.id === id)?.label || id;
  const noteUrl = (note) => `nota.html?id=${encodeURIComponent(note.id)}${category ? `&tema=${encodeURIComponent(category)}` : ""}`;
  const dateLabel = (date) => new Date(`${date}T12:00:00`).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
  const readingTime = (note) => Math.max(1, Math.ceil(note.paragraphs.join(" ").split(/\s+/).length / 180));
  const portalUrl = (id = "") => `portal.html${id ? `?tema=${encodeURIComponent(id)}` : ""}`;
  const page = document.body.dataset.page;

  // Storage is optional: the reading controls still work if the browser blocks it.
  function remember(key, value) {
    try { localStorage.setItem(key, value); } catch { /* No persistence available. */ }
  }
  function recall(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }

  window.PortalShell.mount({ page, category, categories, portalUrl });
  window.PortalPreferences.mount();

  const panel = document.getElementById("reader-panel");
  const menuButton = document.querySelector(".menu-toggle");
  const backdrop = document.querySelector(".panel-backdrop");
  const mobile = matchMedia("(max-width: 900px)");
  let menuOpen = !mobile.matches;
  function setMenu(open, restoreFocus = true) {
    menuOpen = open;
    document.body.classList.toggle("menu-open", open);
    document.body.classList.toggle("rail-closed", !open);
    menuButton.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    panel.inert = !open;
    if (open && mobile.matches) panel.querySelector(".menu-close").focus();
    else if (restoreFocus && mobile.matches) menuButton.focus();
  }
  menuButton.addEventListener("click", () => setMenu(!menuOpen));
  document.querySelector(".menu-close").addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  panel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false, false)));
  document.addEventListener("keydown", (event) => {
    if (!menuOpen || !mobile.matches) return;
    if (event.key === "Escape") setMenu(false);
    if (event.key !== "Tab") return;
    const items = [...panel.querySelectorAll("a, button")].filter((item) => item.getClientRects().length);
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  mobile.addEventListener("change", () => {
    const focusWasInPanel = panel.contains(document.activeElement);
    setMenu(!mobile.matches, false);
    if (focusWasInPanel) menuButton.focus();
  });
  setMenu(menuOpen, false);

  function setSize(size) {
    if (!["normal", "large", "xlarge"].includes(size)) size = "normal";
    document.body.dataset.fontSize = size;
    document.querySelectorAll("[data-size]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.size === size)));
    remember("portal-bahia-font", size);
  }
  function setFocus(active) {
    document.body.classList.toggle("focused-reading", active);
    document.querySelectorAll("[data-focus-toggle]").forEach((button) => button.setAttribute("aria-pressed", String(active)));
    remember("portal-bahia-focus", String(active));
  }
  document.querySelectorAll("[data-size]").forEach((button) => button.addEventListener("click", () => setSize(button.dataset.size)));
  document.querySelectorAll("[data-focus-toggle]").forEach((button) => button.addEventListener("click", () => setFocus(!document.body.classList.contains("focused-reading"))));
  setSize(recall("portal-bahia-font", "normal"));
  setFocus(recall("portal-bahia-focus", "false") === "true");

  function card(note, index, compact = false) {
    return `<article class="note-card ${index === 0 && !compact ? "lead-card" : ""}">
      <div class="card-copy"><p class="eyebrow">${note.categories.map(topicLabel).join(" / ")}</p>
      <h3><a href="${noteUrl(note)}">${note.title}</a></h3>
      <p class="card-excerpt">${note.excerpt}</p><div class="card-meta"><span>${note.author}</span><span>${readingTime(note)} min de lectura</span></div>
      <a class="read-link" href="${noteUrl(note)}">Leer la nota <span aria-hidden="true">↗</span><span class="sr-only">: ${note.title}</span></a></div></article>`;
  }

  if (page === "portal") {
    const filtered = category ? notes.filter((note) => note.categories.includes(category)) : notes;
    document.getElementById("topic-bar").innerHTML = `<a href="portal.html" ${!category ? 'aria-current="page"' : ""}>Todas las notas</a>${categories.map((item) => `<a href="${portalUrl(item.id)}" ${category === item.id ? 'aria-current="page"' : ""}>${item.label}</a>`).join("")}<span class="topic-bar-end">Una ciudad, muchas miradas</span>`;
    if (category) {
      document.getElementById("section-kicker").textContent = "Explorar por tema";
      document.getElementById("section-title").textContent = topicLabel(category);
      document.title = `${topicLabel(category)} — Portal Bahia`;
    }
    document.getElementById("result-count").textContent = `${filtered.length} notas de ejemplo`;
    document.getElementById("notes-feed").innerHTML = filtered.map((note, index) => card(note, index)).join("");
  }

  if (page === "note") {
    const requestedId = params.get("id");
    const note = requestedId ? notes.find((item) => item.id === requestedId) : notes[0];
    document.getElementById("back-to-portal").href = portalUrl(category);
    if (!note) {
      document.title = "Nota no encontrada — Portal Bahia";
      document.getElementById("note-content").innerHTML = `<section class="not-found"><p class="eyebrow">No encontramos esa mirada</p><h1>Esta nota no está disponible.</h1><p>Podés seguir recorriendo las publicaciones de ejemplo.</p><a class="button button-solid" href="portal.html">Volver al portal →</a></section>`;
      document.querySelector(".related-section").hidden = true;
      return;
    }
    document.title = `${note.title} — Portal Bahia`;
    document.querySelector('meta[name="description"]').content = note.excerpt;
    document.getElementById("note-content").innerHTML = `<article class="full-note">
      <header class="note-header"><div class="note-tags">${note.categories.map((id) => `<a href="${portalUrl(id)}">${topicLabel(id)}</a>`).join("")}</div>
      <h1>${note.title}</h1><p class="note-deck">${note.excerpt}</p>
      <div class="note-byline"><span class="author-avatar" aria-hidden="true">PB</span><div><strong>${note.author}</strong><span>Contenido ficticio para este prototipo</span></div><div class="note-date"><time datetime="${note.date}">${dateLabel(note.date)}</time><span>${readingTime(note)} min de lectura</span></div></div></header>
      <div class="article-body-text reading-body">${note.paragraphs.map((paragraph, index) => `${index === 3 ? `<blockquote>${note.quote}</blockquote>` : ""}<p${index === 0 ? ' class="drop-cap"' : ""}>${paragraph}</p>`).join("")}<p class="end-symbol" aria-label="Fin de la nota">◆</p></div>
      <footer class="note-end"><span>Una mirada, varios caminos.</span><div>${note.categories.map((id) => `<a href="${portalUrl(id)}">${topicLabel(id)} ↗</a>`).join("")}</div><a class="text-link" href="${portalUrl(category)}">← Volver a las notas</a></footer></article>`;
    const related = notes.filter((item) => item.id !== note.id).sort((a, b) => Number(b.categories.some((id) => note.categories.includes(id))) - Number(a.categories.some((id) => note.categories.includes(id)))).slice(0, 2);
    document.getElementById("related-notes").innerHTML = related.map((item, index) => card(item, index, true)).join("");
  }
})();
