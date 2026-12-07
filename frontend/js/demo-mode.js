const hostname = window.location.hostname;
const isStaticDemoHost =
  hostname.endsWith(".github.io") || hostname.endsWith(".vercel.app");

if (isStaticDemoHost) {
  const notice = document.createElement("div");
  notice.className = "alert alert-warning";
  notice.setAttribute("role", "status");
  notice.textContent =
    "Static website preview: login, reports, and database features are unavailable. Do not enter real case details or passwords.";

  const navbar = document.querySelector(".navbar");
  if (navbar) {
    navbar.insertAdjacentElement("afterend", notice);
  } else {
    document.body.insertBefore(notice, document.body.firstChild);
  }

  document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopImmediatePropagation();
    });

    form
      .querySelectorAll(
        'input, textarea, select, button[type="submit"], button:not([type])',
      )
      .forEach(function (control) {
        control.disabled = true;
      });
  });
}
