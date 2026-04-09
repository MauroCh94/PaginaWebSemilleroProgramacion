document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const navToggle = document.querySelector(".nav__toggle");
    const form = document.getElementById("contactForm");
    const formHint = document.getElementById("formHint");
    const currentYear = document.getElementById("year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    if (navToggle) {
        navToggle.addEventListener("click", () => {
            const isOpen = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", String(!isOpen));
            body.classList.toggle("nav-open");
        });

        document.addEventListener("click", (event) => {
            if (!event.target.closest(".nav")) {
                body.classList.remove("nav-open");
                navToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (form.checkValidity()) {
                if (formHint) {
                    formHint.textContent = "Gracias por tu mensaje. Nos pondremos en contacto pronto.";
                }
                form.reset();
            } else if (formHint) {
                formHint.textContent = "Por favor completa todos los campos antes de enviar.";
            }
        });
    }
});