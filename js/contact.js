document.addEventListener("DOMContentLoaded", () => {

    const CONTACT_URL = "https://formspree.io/f/mqpbbqbo";
    const NEWSLETTER_URL = "https://formspree.io/f/maejjoba";


    // Mobile navigation

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {

        navLinks.classList.remove("show");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");

    }

    menuBtn.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuBtn.setAttribute("aria-expanded", String(isOpen));

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", event => {

        if (!event.target.closest(".navbar")) {

            closeMenu();

        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // Navigation search

    const searchBtn = document.querySelector(".search-btn");

    searchBtn.addEventListener("click", () => {

        window.location.href = "destinations.html";

    });


    // Contact form elements

    const contactForm = document.getElementById("contactForm");

    const fullName = document.getElementById("fullName");

    const phone = document.getElementById("phone");

    const subject = document.getElementById("subject");

    const message = document.getElementById("message");

    const formMessage = document.getElementById("formMessage");


    // Newsletter form elements

    const newsletterForm = document.getElementById("newsletterForm");

    const newsletterMessage =
        document.getElementById("newsletterMessage");


    // Formspree configuration

    contactForm.action = CONTACT_URL;
    contactForm.method = "POST";

    newsletterForm.action = NEWSLETTER_URL;
    newsletterForm.method = "POST";


    // Automatically select subject from URL

    const params = new URLSearchParams(window.location.search);

    const requestedSubject = params.get("subject");

    if (requestedSubject) {

        const matchingOption = Array.from(subject.options).find(

            option =>
                option.value.toLowerCase() ===
                requestedSubject.toLowerCase()

        );

        if (matchingOption) {

            subject.value = matchingOption.value;

        }

    }


    // Clear validation errors

    [fullName, phone, message].forEach(field => {

        field.addEventListener("input", () => {

            field.setCustomValidity("");

        });

    });


    // Display form feedback

    function showMessage(element, type, text) {

        element.hidden = false;

        element.className = "form-status " + type;

        element.textContent = text;

    }


    // Validate contact form

    function validateContact() {

        const nameValue = fullName.value.trim();

        const phoneValue = phone.value.trim();

        const messageValue = message.value.trim();

        const phoneDigits = phoneValue.replace(/\D/g, "");


        fullName.setCustomValidity(

            nameValue.length < 2
                ? "Please enter your full name."
                : ""

        );


        phone.setCustomValidity(

            phoneValue &&
            (phoneDigits.length < 8 || phoneDigits.length > 15)

                ? "Please enter a valid phone number."
                : ""

        );


        message.setCustomValidity(

            messageValue.length < 10
                ? "Please enter at least 10 characters."
                : ""

        );

    }


    // Formspree submission function

    function connectForm(
        form,
        statusElement,
        validate,
        successMessage,
        emailSubject,
        loadingText
    ) {

        let isSubmitting = false;

        const submitButton = form.querySelector(
            'button[type="submit"]'
        );


        form.addEventListener("submit", async event => {

            event.preventDefault();


            // Prevent duplicate submissions

            if (isSubmitting) {

                return;

            }


            // Validate form

            validate();

            if (!form.reportValidity()) {

                return;

            }


            // Prepare form information

            const formData = new FormData(form);

            formData.set("_subject", emailSubject);

            formData.set(
                "Submitted At",
                new Date().toISOString()
            );


            // Disable form while submitting

            isSubmitting = true;

            const originalButtonText = submitButton.textContent;

            const controls = Array.from(

                form.querySelectorAll(
                    "input, select, textarea, button"
                )

            ).filter(control => !control.disabled);


            controls.forEach(control => {

                control.disabled = true;

            });

            submitButton.textContent = loadingText;

            form.setAttribute("aria-busy", "true");


            showMessage(

                statusElement,

                "loading",

                "Please wait while we process your request."

            );


            try {

                const response = await fetch(form.action, {

                    method: "POST",

                    body: formData,

                    headers: {

                        "Accept": "application/json"

                    }

                });


                // Successful submission

                if (response.ok) {

                    form.reset();

                    showMessage(

                        statusElement,

                        "success",

                        successMessage

                    );

                } else {

                    const result = await response.json().catch(
                        () => ({})
                    );

                    const errors = Array.isArray(result.errors)

                        ? result.errors
                            .map(error => error.message)
                            .filter(Boolean)
                            .join(" ")

                        : "";


                    showMessage(

                        statusElement,

                        "error",

                        errors ||
                        "Submission failed. Please try again."

                    );

                }

            } catch (error) {

                showMessage(

                    statusElement,

                    "error",

                    "We could not verify your submission. Please check your internet connection before retrying."

                );

                console.error("Formspree error:", error);

            } finally {

                isSubmitting = false;

                controls.forEach(control => {

                    control.disabled = false;

                });

                submitButton.textContent = originalButtonText;

                form.removeAttribute("aria-busy");

            }

        });

    }


    // Connect contact form

    connectForm(

        contactForm,

        formMessage,

        validateContact,

        "Thank you! Your message has been received. Our team will get back to you as soon as possible.",

        "New Wanderly Contact Message",

        "Sending Message..."

    );


    // Connect newsletter form

    connectForm(

        newsletterForm,

        newsletterMessage,

        () => {},

        "Thank you! Your newsletter subscription request has been received.",

        "New Wanderly Newsletter Subscription",

        "Subscribing..."

    );

});