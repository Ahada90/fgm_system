const hostname = window.location.hostname;
const isStaticDemoHost =
  hostname.endsWith(".github.io") || hostname.endsWith(".vercel.app");

if (isStaticDemoHost) {
  const notice = document.createElement("div");
  notice.className = "alert alert-warning";
  notice.setAttribute("role", "status");
  notice.textContent =
    "Demo preview only: try the form with made-up details. Nothing is sent or saved; do not enter real case details or passwords.";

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
        const reportType = document.getElementById("reportType").value;
        const incidentDate = document.getElementById("incidentDate").value;
        const location = document.getElementById("location").value.trim();
        const description = document.getElementById("description").value.trim();
        const alertBox = document.getElementById("alertBox");

        if (
          !reportType ||
          !incidentDate ||
          !location ||
          description.length < 20
        ) {
          if (alertBox) {
            const message = document.createElement("div");
            message.className = "alert alert-warning";
            message.setAttribute("role", "alert");
            message.textContent =
              "For this demo, choose a report type and date, enter a location, and write at least 20 characters in the description. Use made-up details only.";
            alertBox.replaceChildren(message);
            message.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          return;
        }

        document.querySelector("#successState h2").textContent =
          "Demo: Report submitted successfully!";
        document.querySelector("#successState p").textContent =
          "Thank you for trying the form. This was only a demo: your report was not sent or saved. Do not enter real case details.";
        document.querySelector("#successState .ref-box").hidden = true;
        document.getElementById("formState").style.display = "none";
        document.getElementById("successState").style.display = "block";
        window.scrollTo({ top: 0, behavior: "smooth" });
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
