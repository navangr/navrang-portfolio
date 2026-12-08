(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
    toggle.textContent = expanded ? "Menu" : "Close";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    });
  });
})();

// Contact form submission
(() => {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    status.textContent = "Sending your message…";
    status.className = "form-status";
    button.disabled = true;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) {
          const mailSubject = encodeURIComponent(data.subject);
          const mailBody = encodeURIComponent("Name: " + data.name + "\nEmail: " + data.email + "\n\n" + data.message);
          window.location.href = "mailto:solankijayesh@gmail.com?subject=" + mailSubject + "&body=" + mailBody;
          status.textContent = "Your email app has been opened with your message. Please press Send there to complete delivery.";
          status.className = "form-status";
          return;
        }
        throw new Error(result.error || "Message could not be sent. Please email directly.");
      }
      form.reset();
      status.textContent = result.message || "Thank you. Your message has been submitted.";
      status.className = "form-status success";
    } catch (error) {
      status.textContent = error.message || "There was a problem sending your message. Please email solankijayesh@gmail.com directly.";
      status.className = "form-status error";
    } finally {
      button.disabled = false;
    }
  });
})();
