(() => {
  "use strict";

  function create() {
    const bar = document.createElement("header");
    bar.className = "site-bar";
    bar.innerHTML = `
      <button class="menu-toggle press-btn no-print" type="button" aria-label="Menú y herramientas de lectura" aria-controls="reader-panel" aria-expanded="false">
        <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
      </button>
      <div class="navbar-actions" role="group" aria-label="Controles de lectura y configuración">
        <button class="settings-button press-btn no-print" type="button" data-preferences-open aria-label="Configuración" aria-haspopup="dialog" aria-controls="editorial-preferences">
          <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path fill-rule="evenodd" d="M19.14 12.94c.04-.31.06-.62.06-.94s-.02-.63-.07-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.61-.22l-2.39.96a7.1 7.1 0 0 0-1.63-.94l-.36-2.54A.5.5 0 0 0 13.88 2h-3.76a.5.5 0 0 0-.49.42l-.36 2.54c-.59.23-1.14.55-1.63.94l-2.39-.96a.5.5 0 0 0-.61.22L2.72 8.48a.5.5 0 0 0 .12.64l2.03 1.58c-.05.31-.07.62-.07.94s.02.63.07.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.12.21.37.3.61.22l2.39-.96c.49.39 1.04.71 1.63.94l.36 2.54c.04.24.24.42.49.42h3.76c.25 0 .45-.18.49-.42l.36-2.54c.59-.23 1.14-.55 1.63-.94l2.39.96c.24.09.49 0 .61-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.02-1.58ZM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Z"/></svg>
        </button>
        <button class="top-focus-toggle press-btn no-print" type="button" data-focus-toggle aria-pressed="false">
          <span>Lectura silenciosa</span><span class="toggle-track" aria-hidden="true"></span>
        </button>
      </div>`;
    return bar;
  }

  window.PortalNavbar = { create };
})();
