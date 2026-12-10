const hostname = window.location.hostname;
const isStaticDemoHost =
  hostname.endsWith(".github.io") || hostname.endsWith(".vercel.app");

if (isStaticDemoHost) {
  const notice = document.createElement("div");
  notice.className = "alert alert-warning";
  notice.setAttribute("role", "status");
  notice.textContent =
    "Static preview: you can explore the report form, but reports cannot be submitted here. Do not enter real case details or passwords.";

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

      if (form.id === "reportForm") {
        const alertBox = document.getElementById("alertBox");
        if (alertBox) {
          const message = document.createElement("div");
          message.className = "alert alert-warning";
          message.setAttribute("role", "alert");
          message.textContent =
            "This public preview cannot receive or save reports. Please call 116 for help. Do not enter or submit real case details here.";
          alertBox.replaceChildren(message);
          message.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    const reportForm = form.id === "reportForm";
    form
      .querySelectorAll("input, textarea, select, button")
      .forEach(function (control) {
        control.disabled = !reportForm;
      });
  });
}
