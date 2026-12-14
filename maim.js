// Mobile Navigation
export function mobileNavigation() {

    const menuButton = document.getElementById("menu-toggle");

    const nav = document.getElementById("nav-links");

    menuButton.addEventListener("click", function () {

        nav.classList.toggle("active");

    });

    nav.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            nav.classList.remove("active");

        });

    });

}

// Filter Menu
export function filterMenu() {

    const buttons = document.querySelectorAll(".filter-btn");

    const items = document.querySelectorAll(".menu-item");

    buttons.forEach(button => {

        button.addEventListener("click", function () {

            const category = this.dataset.filter;

            buttons.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            items.forEach(item => {

                if (
                    category === "all" ||
                    item.dataset.category === category
                ) {

                    item.classList.remove("hidden");

                } else {

                    item.classList.add("hidden");

                }

            });

        });

    });

}

// Gallery Lightbox
export function galleryLightbox() {

    const images = document.querySelectorAll(".gallery-img");

    const lightbox = document.getElementById("lightbox");

    const preview = document.getElementById("lightbox-image");

    const close = document.getElementById("close-lightbox");

    images.forEach(image => {

        image.addEventListener("click", function () {

            preview.src = this.src;

            preview.alt = this.alt;

            lightbox.classList.add("show");

        });

    });

    function closeGallery() {

        lightbox.classList.remove("show");

        preview.src = "";

    }

    close.addEventListener("click", closeGallery);

    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {

            closeGallery();

        }

    });

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            closeGallery();

        }

    });

}