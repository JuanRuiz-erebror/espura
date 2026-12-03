/**
 * Lazy-load del iframe Visión Global en la landing.
 * El placeholder se mantiene hasta que el embed avisa que la cascada ya pinta
 * (postMessage), no solo hasta el load del documento iframe.
 */
const READY_TYPE = "espura-cascade-ready";
const FALLBACK_MS = 14000;

function mountCascadeEmbed(root = document) {
  const frames = root.querySelectorAll("[data-cascade-embed]");
  if (!frames.length) return;

  const markReady = (wrap) => {
    if (wrap.dataset.ready === "1") return;
    wrap.dataset.ready = "1";
    wrap.classList.add("is-ready");
    wrap.classList.remove("is-loading", "is-booting");
    const ph = wrap.querySelector("[data-cascade-ph]");
    if (ph) {
      window.setTimeout(() => {
        ph.hidden = true;
      }, 480);
    }
  };

  const setLabel = (wrap, key, fallback) => {
    const label = wrap.querySelector("[data-cascade-ph-label]");
    if (!label) return;
    const dict = window.ESPURA_I18N?.[document.documentElement.lang || "es"];
    label.textContent = (dict && dict[key]) || fallback;
  };

  const load = (wrap) => {
    const iframe = wrap.querySelector(".cascade-frame__iframe");
    const ph = wrap.querySelector("[data-cascade-ph]");
    if (!iframe || iframe.dataset.loaded === "1") return;
    const src = iframe.getAttribute("data-src");
    if (!src) return;

    wrap.classList.add("is-loading");
    if (ph) ph.hidden = false;
    setLabel(wrap, "vision.loading", "Cargando Visión Global…");

    iframe.src = src;
    iframe.dataset.loaded = "1";

    iframe.addEventListener(
      "load",
      () => {
        wrap.classList.add("is-booting");
        setLabel(wrap, "vision.booting", "Preparando la animación…");
      },
      { once: true }
    );

    // Si el embed no responde (bloqueo, error), no dejar el overlay eterno.
    window.setTimeout(() => markReady(wrap), FALLBACK_MS);
  };

  window.addEventListener("message", (ev) => {
    const data = ev?.data;
    if (!data || data.type !== READY_TYPE) return;
    frames.forEach((wrap) => {
      const iframe = wrap.querySelector(".cascade-frame__iframe");
      if (!iframe || iframe.dataset.loaded !== "1") return;
      // Mismo origen o mensaje genérico del embed Espura
      if (ev.source && iframe.contentWindow && ev.source !== iframe.contentWindow) return;
      markReady(wrap);
    });
  });

  if (!("IntersectionObserver" in window)) {
    frames.forEach(load);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        load(e.target);
        io.unobserve(e.target);
      }
    },
    // Arrancar un poco antes de entrar en vista para reducir la espera percibida
    { rootMargin: "280px 0px", threshold: 0.02 }
  );
  frames.forEach((el) => io.observe(el));
}

mountCascadeEmbed();
