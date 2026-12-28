// CareerIQ Landing Page

document.addEventListener("DOMContentLoaded", () => {

    const year = document.getElementById("year");

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.getElementById("nav-links");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.textContent = "Menu";

    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent =
                isOpen ? "Close" : "Menu";

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                const wasOpen =
                    navLinks.classList.contains("active");

                closeMenu();

                if (wasOpen) {
                    menuToggle.focus();
                }

            }

        });

        window.matchMedia("(max-width: 900px)")
            .addEventListener("change", closeMenu);

    }

    console.log("CareerIQ loaded successfully!");

});