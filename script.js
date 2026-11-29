
(() => {
    // MENÚ DE NAVEGACIÓN
    const menuButton = document.querySelector(".menu-toggle");
    const menu = document.querySelector("#main-navigation");

    if (menuButton && menu) {

        menuButton.addEventListener("click", () => {

            const isOpen = menu.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        });

        // Cerrar el menú al seleccionar una sección
        menu.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                menu.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.setAttribute("aria-label", "Abrir menú");

            });

        });

    }


    // AÑO AUTOMÁTICO DEL FOOTER
    const year = document.querySelector("#current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

})();
