import { validateEmail, displayMessage } from "./utils.js";

import {
    mobileNavigation,
    filterMenu,
    galleryLightbox
} from "./ui.js";

// Start Application
document.addEventListener("DOMContentLoaded", function () {

    // Mobile Menu
    mobileNavigation();

    // Menu Filtering
    filterMenu();

    // Gallery
    galleryLightbox();

    // Contact Form
    const form = document.getElementById("contact-form");

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("form-message");

        if (name === "" || email === "" || message === "") {

            displayMessage(
                result,
                "Please fill in all fields!",
                false
            );

            return;
        }

        if (!validateEmail(email)) {

            displayMessage(
                result,
                "Please enter a valid email address!",
                false
            );

            return;
        }

        displayMessage(
            result,
            "Thank you! Your message was submitted successfully.",
            true
        );

        form.reset();

    });

});