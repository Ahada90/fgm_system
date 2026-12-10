const hostname = window.location.hostname;
const isStaticDemoHost =
  hostname.endsWith(".github.io") || hostname.endsWith(".vercel.app");

if (isStaticDemoHost) {
  const notice = document.createElement("div");
  notice.className = "alert alert-warning";
  notice.setAttribute("role", "status");
  notice.textContent =
    "Static preview: you can explore the report form, but submissions, login, and database features are unavailable. Do not enter real case details or passwords.";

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

    const reportForm = form.id === "reportForm";
    form
      .querySelectorAll("input, textarea, select, button")
      .forEach(function (control) {
        control.disabled = !reportForm || control.type === "submit";
      });
  });
}
