"use strict";

const menuButton = document.querySelector(".nav-toggle");
const navigationLinks = document.querySelector(".nav-links");
const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

function closeMenu() {
    if (!menuButton || !navigationLinks) {
        return;
    }

    menuButton.setAttribute("aria-expanded", "false");
    navigationLinks.classList.remove("is-open");
}

if (menuButton && navigationLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", String(!isOpen));
        navigationLinks.classList.toggle("is-open", !isOpen);
    });

    navigationLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
            menuButton.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            navigationLinks.classList.contains("is-open") &&
            !navigationLinks.contains(event.target) &&
            !menuButton.contains(event.target)
        ) {
            closeMenu();
        }
    });
}