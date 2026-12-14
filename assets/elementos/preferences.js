(() => {
  "use strict";

  const storageKey = "portal-bahia-editorial-accent";
  const defaultColor = "#755278";
  const markerClass = "editorial-accent-word";
  const appliedMarkup = new WeakMap();

  function readColor() {
    try {
      const stored = localStorage.getItem(storageKey);
      return /^#[\da-f]{6}$/i.test(stored || "") ? stored : defaultColor;
    } catch {
      return defaultColor;
    }
  }

  function saveColor(color) {
    try { localStorage.setItem(storageKey, color); } catch { /* Preferences still work for this page. */ }
  }

  function canonicalMarkup(element) {
    const clone = element.cloneNode(true);
    clone.querySelectorAll(`.${markerClass}`).forEach((mark) => mark.replaceWith(...mark.childNodes));
    return clone.innerHTML;
  }

  function isExcludedTextNode(node) {
    const parent = node.parentElement;
    return !parent || parent.closest(`button, script, style, [aria-hidden="true"], .${markerClass}`);
  }

  function decorateHeading(heading) {
    const markup = canonicalMarkup(heading);
    if (appliedMarkup.get(heading) === markup) return;

    heading.querySelectorAll(`.${markerClass}`).forEach((mark) => mark.replaceWith(...mark.childNodes));
    heading.normalize();

    const nodes = [];
    let text = "";
    function collect(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (isExcludedTextNode(node)) return;
        nodes.push({ node, start: text.length, end: text.length + node.data.length });
        text += node.data;
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (node !== heading && node.matches("button, script, style, [aria-hidden='true']")) return;
      if (node.tagName === "BR") {
        text += "\n";
        return;
      }
      node.childNodes.forEach(collect);
    }
    collect(heading);

    const words = [];
    const wordPattern = /[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*/gu;
    for (const match of text.matchAll(wordPattern)) words.push({ start: match.index, end: match.index + match[0].length });
    const selected = new Set();
    if (words.length > 1) selected.add(1);
    if (words.length > 5) selected.add(words.length - 1);

    for (const { node, start, end } of nodes) {
      const ranges = [];
      words.forEach((word, index) => {
        if (selected.has(index) && word.start < end && word.end > start) {
          ranges.push({ start: Math.max(word.start, start) - start, end: Math.min(word.end, end) - start });
        }
      });
      if (!ranges.length) continue;

      const fragment = document.createDocumentFragment();
      let offset = 0;
      for (const range of ranges) {
        if (range.start > offset) fragment.append(node.data.slice(offset, range.start));
        const mark = document.createElement("span");
        mark.className = markerClass;
        mark.append(node.data.slice(range.start, range.end));
        fragment.append(mark);
        offset = range.end;
      }
      if (offset < node.data.length) fragment.append(node.data.slice(offset));
      node.replaceWith(fragment);
    }
    appliedMarkup.set(heading, canonicalMarkup(heading));
  }

  function applyToTitles() {
    document.querySelectorAll("main#contenido h1, main#contenido h2, main#contenido h3, main#contenido h4, main#contenido h5, main#contenido h6, .page-sidebar h1, .page-sidebar h2, .page-sidebar h3, .page-sidebar h4, .page-sidebar h5, .page-sidebar h6")
      .forEach(decorateHeading);
  }

  function mount() {
    const openButton = document.querySelector("[data-preferences-open]");
    const dialog = document.createElement("dialog");
    dialog.id = "editorial-preferences";
    dialog.className = "preferences-dialog";
    dialog.setAttribute("aria-labelledby", "preferences-title");
    dialog.innerHTML = `
      <form method="dialog">
        <div class="preferences-heading">
          <div><p class="eyebrow">Configuración</p><h2 id="preferences-title">Color de títulos</h2></div>
          <button class="preferences-close" type="submit" aria-label="Cerrar configuración">×</button>
        </div>
        <label class="preferences-color-label" for="editorial-accent">Color de palabras destacadas</label>
        <input id="editorial-accent" name="color" type="color" value="${readColor()}">
        <p class="preferences-help">Se aplica a la segunda palabra y, en títulos de más de cinco palabras, también a la última. También identifica rótulos editoriales y encabezados de utilería y navegación.</p>
        <button class="preferences-reset" type="button" data-preferences-reset>Restablecer color sugerido</button>
      </form>`;
    document.body.append(dialog);

    const colorInput = dialog.querySelector("#editorial-accent");
    function setColor(color, persist) {
      const safeColor = /^#[\da-f]{6}$/i.test(color) ? color : defaultColor;
      document.documentElement.style.setProperty("--title-word-color", safeColor);
      colorInput.value = safeColor;
      if (persist) saveColor(safeColor);
    }
    setColor(readColor(), false);
    colorInput.addEventListener("input", () => setColor(colorInput.value, true));
    dialog.querySelector("[data-preferences-reset]").addEventListener("click", () => setColor(defaultColor, true));
    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        setColor(/^#[\da-f]{6}$/i.test(event.newValue || "") ? event.newValue : defaultColor, false);
      }
    });
    openButton.addEventListener("click", () => {
      if (!dialog.open) dialog.showModal();
    });

    applyToTitles();
    new MutationObserver(applyToTitles).observe(document.body, { subtree: true, childList: true, characterData: true });
  }

  window.PortalPreferences = { mount };
})();
