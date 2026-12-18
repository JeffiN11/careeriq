
// ==================================
// CareerIQ JavaScript
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("CareerIQ loaded successfully!");

    // Automatically update the footer year

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Mobile navigation menu

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

        });

        // Close mobile menu after selecting a link

        const links = navLinks.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }

});
