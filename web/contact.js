(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("contact-status");
  const submitBtn = form.querySelector('[type="submit"]');

  const setStatus = (key, kind) => {
    if (!status) return;
    status.dataset.kind = kind || "";
    status.dataset.i18n = key;
    const dict = window.ESPURA_I18N;
    const lang = document.documentElement.lang || "es";
    const text =
      (dict && dict[lang] && dict[lang][key]) ||
      (dict && dict.es && dict.es[key]) ||
      status.textContent;
    status.textContent = text;
    status.hidden = !key;
  };

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    if (form.dataset.busy === "1") return;

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      message: String(data.get("message") || "").trim(),
      website: String(data.get("website") || "").trim(),
      lang: document.documentElement.lang || "es",
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("contact.err.required", "error");
      return;
    }

    form.dataset.busy = "1";
    if (submitBtn) submitBtn.disabled = true;
    setStatus("contact.sending", "info");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        const err = json.error || "server";
        const map = {
          name: "contact.err.name",
          email: "contact.err.email",
          message: "contact.err.message",
        };
        setStatus(map[err] || "contact.err.server", "error");
        return;
      }
      form.reset();
      setStatus("contact.ok", "ok");
    } catch {
      setStatus("contact.err.network", "error");
    } finally {
      form.dataset.busy = "0";
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();
