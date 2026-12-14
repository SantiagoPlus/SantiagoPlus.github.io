(() => {
  "use strict";
  function mount({ page, category, categories, portalUrl }) {
    const main = document.querySelector("main#contenido");
    main.tabIndex = 0;
    main.addEventListener("keydown", (event) => {
      if (!["PageDown", "PageUp"].includes(event.key)) return;
      event.preventDefault();
      main.scrollBy({ top: (event.key === "PageDown" ? 1 : -1) * main.clientHeight * 0.9, behavior: "auto" });
    });
    const bar = window.PortalNavbar.create();
    const layout = document.createElement("div");
    layout.className = "page-layout";
    const reader = document.createElement("div");
    reader.id = "reader-shell";
    reader.innerHTML = `
      <div class="panel-backdrop" hidden></div>
      <aside class="reader-panel" id="reader-panel" aria-label="Herramientas y navegación">
        <div class="panel-heading"><button class="menu-close" type="button" aria-label="Cerrar menú">×</button></div>
        <section class="reader-tools newsprint-sheet" aria-labelledby="tools-title">
          <p class="tool-kicker">Utilería de lectura</p>
          <h2 id="tools-title" class="panel-section-title">Herramientas de Lectura</h2>
          <hr class="tool-divider">
          <button class="focus-toggle" type="button" data-focus-toggle aria-pressed="false"><span>Lectura silenciosa</span><span class="toggle-track" aria-hidden="true"></span></button>
          <p class="control-label" id="font-label">Cuerpo tipográfico</p>
          <div class="font-controls" role="group" aria-labelledby="font-label"><button type="button" data-size="normal" aria-label="Texto normal">Normal</button><button type="button" data-size="large" aria-label="Texto grande">Grande</button><button type="button" data-size="xlarge" aria-label="Texto muy grande">Mayor</button></div>
          <hr class="tool-divider">
          <p class="tool-meta">• Edición pública · Sin algoritmos · Sin métricas</p>
        </section>
        <nav class="panel-navigation newsprint-sheet" aria-labelledby="navigation-title"><p class="tool-kicker">Guía del lector</p><h2 class="panel-section-title" id="navigation-title">Navegación</h2>
          <a href="index.html" ${page === "landing" ? 'aria-current="page"' : ""}><span aria-hidden="true">⌂</span> Landing</a>
          <a href="portal.html" ${page === "portal" && !category ? 'aria-current="page"' : ""}><span aria-hidden="true">▤</span> Portal</a>
          <p class="nav-subheading">Explorar por tema</p>
          ${categories.map((item, index) => `<a class="${item.separatorBefore ? "nav-separator" : ""}" href="${portalUrl(item.id)}" ${page === "portal" && category === item.id ? 'aria-current="page"' : ""}><span class="nav-number" aria-hidden="true">0${index + 1}</span> ${item.label}</a>`).join("")}
        </nav>
        <div class="panel-bottom"><span class="status-dot" aria-hidden="true"></span> Una comunidad en construcción<p>Primera edición · Prototipo</p><a href="index.html#como-funciona">Acerca de este espacio ↗</a></div>
      </aside>`;
    main.before(bar, layout);
    layout.append(reader, main);
    if (page !== "landing") {
      const sidebar = document.createElement("aside");
      sidebar.className = `page-sidebar newsprint-sheet${page === "portal" ? " community-sidebar" : ""}`;
      sidebar.setAttribute("aria-label", page === "portal" ? "Información del portal" : "Barra lateral");
      const content = document.getElementById("sidebar-content");
      if (content) sidebar.append(content.content.cloneNode(true));
      layout.append(sidebar);
    }
  }
  window.PortalShell = { mount };
})();
