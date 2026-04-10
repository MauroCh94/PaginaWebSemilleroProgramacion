document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const navToggle = document.querySelector(".nav__toggle");
    const formulario = document.getElementById("formularioContacto");
    const pistaFormulario = document.getElementById("pistaFormulario");
    const anioActual = document.getElementById("anio");

    if (anioActual) {
        anioActual.textContent = new Date().getFullYear();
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

    if (formulario) {
        formulario.addEventListener("submit", (event) => {
            event.preventDefault();
            if (formulario.checkValidity()) {
                if (pistaFormulario) {
                    pistaFormulario.textContent = "Gracias por tu mensaje. Nos pondremos en contacto pronto.";
                }
                formulario.reset();
            } else if (pistaFormulario) {
                pistaFormulario.textContent = "Por favor completa todos los campos antes de enviar.";
            }
        });
    }

    const galeria = document.querySelector(".gallery__grid");
    const modalGaleria = document.getElementById("galeriaModal");
    const imagenModal = document.getElementById("imagenModal");
    const leyendaModal = document.getElementById("leyendaModal");
    const cerrarModal = document.getElementById("cerrarModal");

    const cerrarAmpliador = () => {
        if (!modalGaleria) return;
        modalGaleria.classList.remove("lightbox--open");
        modalGaleria.setAttribute("aria-hidden", "true");
        imagenModal.src = "";
        imagenModal.alt = "";
        leyendaModal.textContent = "";
    };

    const abrirAmpliador = (src, alt) => {
        if (!modalGaleria || !imagenModal || !leyendaModal) return;
        imagenModal.src = src;
        imagenModal.alt = alt;
        leyendaModal.textContent = alt || "Imagen ampliada del semillero";
        modalGaleria.classList.add("lightbox--open");
        modalGaleria.setAttribute("aria-hidden", "false");
    };

    if (galeria && modalGaleria && imagenModal && leyendaModal && cerrarModal) {
        galeria.addEventListener("click", (event) => {
            const elementoGaleria = event.target.closest(".gallery__item");
            if (!elementoGaleria) return;
            event.preventDefault();
            const img = elementoGaleria.querySelector("img");
            abrirAmpliador(elementoGaleria.href, img?.alt || "Imagen ampliada del semillero");
        });

        cerrarModal.addEventListener("click", cerrarAmpliador);

        modalGaleria.addEventListener("click", (event) => {
            if (event.target === modalGaleria) {
                cerrarAmpliador();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                cerrarAmpliador();
            }
        });
    }
});
