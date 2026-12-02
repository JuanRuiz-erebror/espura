/**
 * Lazy-load del iframe Visión Global en la landing (solo al entrar en viewport).
 */
function mountCascadeEmbed(root = document) {
  const frames = root.querySelectorAll("[data-cascade-embed]");
  if (!frames.length) return;

  const load = (wrap) => {
    const iframe = wrap.querySelector(".cascade-frame__iframe");
    const ph = wrap.querySelector("[data-cascade-ph]");
    if (!iframe || iframe.dataset.loaded === "1") return;
    const src = iframe.getAttribute("data-src");
    if (!src) return;
    iframe.src = src;
    iframe.dataset.loaded = "1";
    iframe.addEventListener(
      "load",
      () => {
        wrap.classList.add("is-ready");
        if (ph) ph.hidden = true;
      },
      { once: true }
    );
  };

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
    { rootMargin: "120px 0px", threshold: 0.08 }
  );
  frames.forEach((el) => io.observe(el));
}

mountCascadeEmbed();
