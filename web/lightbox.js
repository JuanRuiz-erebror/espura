(() => {
  const SELECTOR =
    ".chain-fig, .ax-fig img, .ax-thumb, .teach-fig img, .eq-fig img";

  function captionFor(img) {
    const fig = img.closest("figure");
    const cap = fig?.querySelector(".fig-cap");
    if (cap && cap.textContent.trim()) return cap.textContent.trim();
    const panel = img.closest(".ax-panel");
    if (panel) {
      const title = panel.querySelector("h3");
      if (title) return title.textContent.replace(/\s+/g, " ").trim();
    }
    const chain = img.closest(".chain li");
    if (chain) {
      const strong = chain.querySelector("strong");
      if (strong) return strong.textContent.trim();
    }
    const row = img.closest(".axiom-index li");
    if (row) {
      const strong = row.querySelector("strong");
      if (strong) return strong.textContent.trim();
    }
    const section = img.closest("section");
    const h2 = section?.querySelector("h2");
    return h2 ? h2.textContent.trim() : "";
  }

  function init() {
    const modal = document.getElementById("fig-modal");
    if (!modal) return;

    const dialog = modal.querySelector(".fig-modal__dialog");
    const big = modal.querySelector(".fig-modal__img");
    const title = modal.querySelector(".fig-modal__title");
    const closeEls = modal.querySelectorAll("[data-fig-close]");
    let lastFocus = null;

    const openLabel =
      document.documentElement.lang === "en"
        ? "View larger illustration"
        : "Ver ilustración ampliada";

    document.querySelectorAll(SELECTOR).forEach((img) => {
      img.classList.add("fig-zoom");
      img.setAttribute("tabindex", "0");
      img.setAttribute("role", "button");
      img.setAttribute("data-i18n-aria", "fig.open");
      img.setAttribute("aria-label", openLabel);
      const open = () => openModal(img);
      img.addEventListener("click", open);
      img.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
    });

    function openModal(img) {
      lastFocus = document.activeElement;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt || "";
      title.textContent = captionFor(img);
      modal.hidden = false;
      document.body.classList.add("fig-modal-open");
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        dialog?.querySelector("[data-fig-close]")?.focus();
      });
    }

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.classList.remove("fig-modal-open");
      const finish = () => {
        modal.hidden = true;
        big.removeAttribute("src");
        title.textContent = "";
        if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
      };
      window.setTimeout(finish, 180);
    }

    closeEls.forEach((el) => el.addEventListener("click", closeModal));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        event.preventDefault();
        closeModal();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
