(() => {
  /**
   * Escala display math al ancho del bloque.
   * KaTeX fuerza white-space:nowrap → sin escala hay overflow.
   * Preferimos `zoom` (encoge layout real); fallback transform+scale.
   */
  function ensureMathFit(block) {
    let stage = block.querySelector(":scope > .math-fit");
    if (stage) return stage;
    stage = document.createElement("div");
    stage.className = "math-fit";
    while (block.firstChild) stage.appendChild(block.firstChild);
    block.appendChild(stage);
    return stage;
  }

  function resetFit(stage) {
    stage.style.zoom = "";
    stage.style.transform = "";
    stage.style.transformOrigin = "top center";
    stage.style.marginBottom = "";
    stage.style.width = "";
  }

  function fitMathBlocks() {
    document.querySelectorAll(".math-block").forEach((block) => {
      const stage = ensureMathFit(block);
      resetFit(stage);

      const style = getComputedStyle(block);
      const padX =
        (parseFloat(style.paddingLeft) || 0) +
        (parseFloat(style.paddingRight) || 0);
      const avail = block.clientWidth - padX;
      if (avail <= 0) return;

      const need = Math.max(stage.scrollWidth, stage.offsetWidth);
      if (need <= avail + 0.5) return;

      const scale = avail / need;
      const supportsZoom =
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("zoom", "0.5");

      if (supportsZoom) {
        stage.style.zoom = String(scale);
      } else {
        stage.style.transform = `scale(${scale})`;
        const unscaled = stage.offsetHeight;
        stage.style.marginBottom = `${unscaled * (scale - 1)}px`;
      }
    });
  }

  let fitTimer = 0;
  function scheduleFitMath() {
    window.clearTimeout(fitTimer);
    fitTimer = window.setTimeout(() => {
      requestAnimationFrame(fitMathBlocks);
    }, 30);
  }

  function renderMath() {
    if (typeof renderMathInElement !== "function") return;
    renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
      ],
      throwOnError: false,
    });
    fitMathBlocks();
    // KaTeX / webfonts pueden acabar de medir un frame después
    requestAnimationFrame(() => {
      fitMathBlocks();
      scheduleFitMath();
    });
  }

  function initLightbox() {
    const modal = document.getElementById("fig-modal");
    if (!modal) return;
    const big = modal.querySelector(".fig-modal__img");
    const title = modal.querySelector(".fig-modal__title");
    let lastFocus = null;

    function open(img) {
      lastFocus = document.activeElement;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt || "";
      const cap =
        img.closest("figure")?.querySelector("figcaption")?.textContent ||
        img.alt ||
        "Ilustración";
      title.textContent = cap;
      modal.hidden = false;
      document.body.classList.add("fig-modal-open");
      modal.querySelector("[data-fig-close]")?.focus();
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove("fig-modal-open");
      big.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.querySelectorAll(".wiki-fig img, img.fig-zoom").forEach((img) => {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => open(img));
      img.tabIndex = 0;
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(img);
        }
      });
    });

    modal.querySelectorAll("[data-fig-close]").forEach((el) => {
      el.addEventListener("click", close);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });
  }

  function initNav() {
    const btn = document.querySelector("[data-wiki-menu]");
    const backdrop = document.querySelector("[data-wiki-backdrop]");
    const active = document.querySelector(".wiki-toc li.is-active");
    active?.scrollIntoView({ block: "nearest" });

    if (!btn) return;

    const setOpen = (open) => {
      document.body.classList.toggle("wiki-nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (backdrop) backdrop.hidden = !open;
    };

    btn.addEventListener("click", () => {
      setOpen(!document.body.classList.contains("wiki-nav-open"));
    });
    backdrop?.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    document.querySelectorAll(".wiki-toc a").forEach((a) => {
      a.addEventListener("click", () => setOpen(false));
    });
  }

  /** Fuerza descarga de PDF sin abandonar la página (viewer interno del navegador). */
  function initPdfDownloads() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest?.("a.wiki-pdf-btn, a.pdf-mini, a.header-pdf");
      if (!a || !a.href) return;
      const href = a.getAttribute("href") || "";
      if (!/\.pdf($|[?#])/i.test(href)) return;
      e.preventDefault();
      e.stopPropagation();
      const name =
        a.getAttribute("download") ||
        decodeURIComponent(href.split("/").pop().split("?")[0]) ||
        "espura.pdf";
      fetch(a.href)
        .then((r) => {
          if (!r.ok) throw new Error(String(r.status));
          return r.blob();
        })
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          const tmp = document.createElement("a");
          tmp.href = url;
          tmp.download = name;
          tmp.rel = "noopener";
          document.body.appendChild(tmp);
          tmp.click();
          tmp.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1500);
        })
        .catch(() => {
          window.location.assign(a.href);
        });
    });
  }

  function init() {
    renderMath();
    initLightbox();
    initNav();
    initPdfDownloads();
    window.addEventListener("resize", scheduleFitMath);
    if (typeof ResizeObserver === "function") {
      const main = document.querySelector(".wiki-main");
      if (main) new ResizeObserver(scheduleFitMath).observe(main);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        fitMathBlocks();
        scheduleFitMath();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  window.addEventListener("load", () => {
    renderMath();
    fitMathBlocks();
    scheduleFitMath();
  });
})();
