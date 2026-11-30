(() => {
  function init() {
    const stage = document.querySelector("[data-axiom-stage]");
    if (!stage) return;

    const edges = [...stage.querySelectorAll(".ax-edge")];
    const panels = [...stage.querySelectorAll("[data-ax-panel]")];
    const rows = [...document.querySelectorAll(".axiom-index [data-ax-row]")];
    let active = "1";

    function setActive(id) {
      if (!id) return;
      active = String(id);
      edges.forEach((edge) => {
        edge.classList.toggle("is-active", edge.dataset.ax === active);
      });
      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.dataset.axPanel === active);
      });
      rows.forEach((row) => {
        row.classList.toggle("is-active", row.dataset.axRow === active);
      });
    }

    edges.forEach((edge) => {
      const id = edge.dataset.ax;
      edge.addEventListener("mouseenter", () => setActive(id));
      edge.addEventListener("focus", () => setActive(id));
      edge.addEventListener("click", () => setActive(id));
      edge.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          setActive(id);
        }
      });
    });

    rows.forEach((row) => {
      row.addEventListener("mouseenter", () => setActive(row.dataset.axRow));
      row.addEventListener("focusin", () => setActive(row.dataset.axRow));
    });

    setActive(active);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
