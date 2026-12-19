
// LUXORA MOTORS - Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Contact Form Functionality
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const subject = document.getElementById("subject").value;
            const message = document.getElementById("message").value;

            if (name && email && subject && message) {

                alert(
                    "Thank you, " + name +
                    "! Your message has been received in this demo."
                );

                contactForm.reset();

            } else {
                alert("Please fill in all fields.");
            }

        });

    }

    // Current Year in Footer
    const footerParagraphs = document.querySelectorAll("footer p");

    footerParagraphs.forEach(function (paragraph) {

        if (paragraph.textContent.includes("2026")) {
            paragraph.textContent =
                "© " + new Date().getFullYear() +
                " LUXORA MOTORS. All Rights Reserved.";
        }

    });

});
