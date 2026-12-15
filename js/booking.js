
document.addEventListener("DOMContentLoaded", () => {

    const FORMSPREE_URL = "https://formspree.io/f/mvkrraqk";

    const tours = {

        "tokeh-beach": {
            name: "Tokeh Beach Escape",
            location: "Tokeh, Sierra Leone",
            duration: "2 Days / 1 Night",
            price: 900,
            image: "tokeh-beach.jpg"
        },

        "bunce-island": {
            name: "Bunce Island Heritage Tour",
            location: "Sierra Leone River",
            duration: "1 Day",
            price: 750,
            image: "bunce-island.jpg"
        },

        "tacugama": {
            name: "Tacugama Sanctuary",
            location: "Western Area Peninsula",
            duration: "1 Day",
            price: 500,
            image: "tacugama.jpg"
        },

        "river-number-two": {
            name: "River Number Two Beach",
            location: "Western Area Peninsula",
            duration: "1 Day",
            price: 600,
            image: "river-number-two.jpg"
        },

        "banana-island": {
            name: "Banana Island Escape",
            location: "Banana Island",
            duration: "2 Days / 1 Night",
            price: 1500,
            image: "banana-island.jpg"
        },

        "mozza": {
            name: "Mozza Beach Resort",
            location: "Western Area Peninsula",
            duration: "1 Day",
            price: 800,
            image: "mozza.jpg"
        },

        "mambo-waterfall": {
            name: "Mambo Waterfall Adventure",
            location: "Western Area Peninsula",
            duration: "1 Day",
            price: 450,
            image: "mambo-waterfall.jpg"
        },

        "bureh-beach": {
            name: "Bureh Beach Adventure",
            location: "Bureh Town",
            duration: "1 Day",
            price: 650,
            image: "bureh-beach.jpg"
        },

        "tiwai-island": {
            name: "Tiwai Island Experience",
            location: "Moa River",
            duration: "3 Days / 2 Nights",
            price: 2200,
            image: "tiwia-island.jpg"
        },

        "gola-rainforest": {
            name: "Gola Rainforest Adventure",
            location: "Eastern Sierra Leone",
            duration: "3 Days / 2 Nights",
            price: 1800,
            image: "Gola-Rainforest.jpg"
        },

        "lakka-beach": {
            name: "Lakka Beach Escape",
            location: "Lakka",
            duration: "1 Day",
            price: 400,
            image: "lakaka-beach.jpg"
        },

        "aberdeen-beach": {
            name: "Aberdeen Beach Experience",
            location: "Freetown",
            duration: "1 Day",
            price: 350,
            image: "aberdeen-beach.jpg"
        },

        "estuary-resort": {
            name: "Estuary Resort Getaway",
            location: "Sierra Leone",
            duration: "2 Days / 1 Night",
            price: 1200,
            image: "estuary-resort.jpg"
        },

        "leicester-peak": {
            name: "Leicester Peak Adventure",
            location: "Freetown",
            duration: "1 Day",
            price: 350,
            image: "leicester-peak.jpg"
        },

        "outamba-kilimi": {
            name: "Outamba-Kilimi Adventure",
            location: "Northern Sierra Leone",
            duration: "3 Days / 2 Nights",
            price: 2000,
            image: "outamba-park.jpg"
        },

        "bonthe-island": {
            name: "Bonthe Island Experience",
            location: "Southern Sierra Leone",
            duration: "3 Days / 2 Nights",
            price: 1800,
            image: "bonthe - island.jpg"
        },

        "discover-freetown": {
            name: "Discover Freetown",
            location: "Freetown",
            duration: "2 Days / 1 Night",
            price: 1200,
            image: "leicester-peak.jpg"
        },

        "beach-escape": {
            name: "Beach Escape",
            location: "Tokeh & River No. 2",
            duration: "2 Days / 1 Night",
            price: 900,
            image: "tokeh-beach.jpg"
        },

        "heritage-tour": {
            name: "Heritage Tour",
            location: "Bunce Island & Historic Sites",
            duration: "2 Days / 1 Night",
            price: 1500,
            image: "bunce-island.jpg"
        },

        "nature-wildlife": {
            name: "Nature & Wildlife",
            location: "Tacugama Sanctuary",
            duration: "2 Days / 1 Night",
            price: 800,
            image: "tacugama.jpg"
        },

        "island-getaway": {
            name: "Island Getaway",
            location: "Banana Island",
            duration: "4 Days / 3 Nights",
            price: 3500,
            image: "banana-island.jpg"
        },

        "mountain-adventure": {
            name: "Mountain Adventure",
            location: "Loma Mountains",
            duration: "3 Days / 2 Nights",
            price: 1300,
            image: "leicester-peak.jpg"
        },

        "tiwai-eco-expedition": {
            name: "Tiwai Island Eco Expedition",
            location: "Tiwai Island",
            duration: "4 Days / 3 Nights",
            price: 2800,
            image: "tiwia-island.jpg"
        },

        "outamba-safari": {
            name: "Outamba-Kilimi Safari",
            location: "Outamba-Kilimi National Park",
            duration: "4 Days / 3 Nights",
            price: 2600,
            image: "outamba-park.jpg"
        },

        "gola-explorer": {
            name: "Gola Rainforest Explorer",
            location: "Gola Rainforest",
            duration: "5 Days / 4 Nights",
            price: 2200,
            image: "Gola-Rainforest.jpg"
        }

    };

    // Booking elements

    const bookingForm = document.getElementById("bookingForm");
    const tourSelect = document.getElementById("tourSelect");
    const guests = document.getElementById("guests");
    const travelDate = document.getElementById("travelDate");

    const tourImage = document.getElementById("tourImage");
    const tourName = document.getElementById("tourName");
    const tourLocation = document.getElementById("tourLocation");
    const tourDuration = document.getElementById("tourDuration");
    const tourGuests = document.getElementById("tourGuests");
    const tourPrice = document.getElementById("tourPrice");
    const totalPrice = document.getElementById("totalPrice");

    const bookingMessage = document.getElementById("bookingMessage");

    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");
    const phoneInput = document.getElementById("phone");
    const requestsInput = document.getElementById("requests");

    const submitButton = bookingForm.querySelector(
        'button[type="submit"]'
    );

    let isSubmitting = false;

    bookingForm.action = FORMSPREE_URL;
    bookingForm.method = "POST";


    // Format currency

    function formatPrice(amount) {

        return "SLE " + Number(amount).toLocaleString("en-US");

    }


    // Load tours into dropdown

    const destinationGroup = document.createElement("optgroup");
    destinationGroup.label = "Destinations";

    const packageGroup = document.createElement("optgroup");
    packageGroup.label = "Tour Packages";

    tourSelect.innerHTML = "";

    Object.entries(tours).forEach(([id, tour], index) => {

        const option = document.createElement("option");

        option.value = id;

        option.textContent =
            tour.name + " — " + formatPrice(tour.price);

        if (index < 16) {

            destinationGroup.appendChild(option);

        } else {

            packageGroup.appendChild(option);

        }

    });

    tourSelect.appendChild(destinationGroup);
    tourSelect.appendChild(packageGroup);


    // Get selected tour from URL

    const params = new URLSearchParams(window.location.search);

    const requestedTour =
        params.get("id") || params.get("tour");

    const aliases = {
        "mozza-beach": "mozza",
        "outamba-park": "outamba-kilimi"
    };

    const resolvedTour =
        Object.hasOwn(aliases, requestedTour)
            ? aliases[requestedTour]
            : requestedTour;

    let selectedTourId = Object.hasOwn(tours, resolvedTour)
        ? resolvedTour
        : "tokeh-beach";

    tourSelect.value = selectedTourId;


    // Prevent past travel dates

    function getLocalDate() {

        const today = new Date();

        return [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

    }

    travelDate.min = getLocalDate();


    // Calculate total booking price

    function updateTotal() {

        const tour = tours[selectedTourId];

        const numberOfGuests = Number(guests.value);

        const total = tour.price * numberOfGuests;

        totalPrice.textContent = formatPrice(total);

    }


    // Update selected tour information

    function updateSelectedTour() {

        const tour = tours[selectedTourId];

        tourImage.src = "images/" + tour.image;
        tourImage.alt = tour.name;

        tourName.textContent = tour.name;
        tourLocation.textContent = tour.location;
        tourDuration.textContent = tour.duration;
        tourGuests.textContent = "1–10 Guests";

        tourPrice.textContent =
            formatPrice(tour.price) + " / person";

        document.title =
            "Book " + tour.name + " | Wanderly";

        updateTotal();

    }


    // Change selected tour

    tourSelect.addEventListener("change", () => {

        if (!Object.hasOwn(tours, tourSelect.value)) {

            tourSelect.value = selectedTourId;

            return;

        }

        selectedTourId = tourSelect.value;

        const url = new URL(window.location.href);

        url.searchParams.set("id", selectedTourId);
        url.searchParams.delete("tour");

        window.history.replaceState({}, "", url);

        bookingMessage.hidden = true;

        updateSelectedTour();

    });


    // Change number of guests

    guests.addEventListener("change", updateTotal);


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

        window.location.href = "packages.html";

    });


    // Display booking feedback

    function showMessage(type, title, messages) {

        bookingMessage.hidden = false;

        bookingMessage.className = "booking-" + type;

        bookingMessage.replaceChildren();

        const heading = document.createElement("h3");

        heading.textContent = title;

        bookingMessage.appendChild(heading);

        messages.forEach(message => {

            const paragraph = document.createElement("p");

            paragraph.textContent = message;

            bookingMessage.appendChild(paragraph);

        });

        if (type === "success") {

            bookingMessage.style.background = "#EDF7E8";
            bookingMessage.style.color = "#28572B";
            bookingMessage.style.borderColor = "#B5D8A2";

        } else if (type === "error") {

            bookingMessage.style.background = "#FFF0F0";
            bookingMessage.style.color = "#A12626";
            bookingMessage.style.borderColor = "#F0B4B4";

        } else {

            bookingMessage.style.background = "#F0F5FA";
            bookingMessage.style.color = "#31536D";
            bookingMessage.style.borderColor = "#C8D9E8";

        }

        bookingMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });

    }


    // Clear validation errors when editing

    [fullNameInput, phoneInput, travelDate].forEach(input => {

        input.addEventListener("input", () => {

            input.setCustomValidity("");

        });

        input.addEventListener("change", () => {

            input.setCustomValidity("");

        });

    });


    // Formspree booking submission

    bookingForm.addEventListener("submit", async event => {

        event.preventDefault();

        if (isSubmitting) {

            return;

        }

        travelDate.min = getLocalDate();

        const fullName = fullNameInput.value.trim();
        const email = emailInput.value.trim();
        const phone = phoneInput.value.trim();
        const requests = requestsInput.value.trim();

        const phoneDigits = phone.replace(/\D/g, "");

        fullNameInput.setCustomValidity(
            fullName.length < 2
                ? "Please enter your full name."
                : ""
        );

        phoneInput.setCustomValidity(
            phoneDigits.length < 8 || phoneDigits.length > 15
                ? "Please enter a valid phone number."
                : ""
        );

        travelDate.setCustomValidity(
            !travelDate.value || travelDate.value < getLocalDate()
                ? "Please select today or a future travel date."
                : ""
        );

        if (!bookingForm.reportValidity()) {

            return;

        }

        if (!Object.hasOwn(tours, tourSelect.value)) {

            showMessage(
                "error",
                "Invalid Tour",
                ["Please select a valid tour package."]
            );

            return;

        }

        const tour = tours[tourSelect.value];

        const numberOfGuests = Number(guests.value);

        if (
            !Number.isInteger(numberOfGuests) ||
            numberOfGuests < 1 ||
            numberOfGuests > 10
        ) {

            showMessage(
                "error",
                "Invalid Number of Guests",
                ["Please select between 1 and 10 guests."]
            );

            return;

        }

        const bookingReference = "WDL-" + Date.now();

        const estimatedTotal = tour.price * numberOfGuests;

        const selectedId = tourSelect.value;

        const selectedDate = travelDate.value;


        // Prepare information for Formspree

        const formData = new FormData();

        formData.append(
            "_subject",
            "New Wanderly Booking - " + bookingReference
        );

        formData.append("Booking Reference", bookingReference);

        formData.append("Full Name", fullName);

        formData.append("email", email);

        formData.append("Phone Number", phone);

        formData.append("Tour ID", selectedId);

        formData.append("Tour Package", tour.name);

        formData.append("Location", tour.location);

        formData.append("Duration", tour.duration);

        formData.append("Number of Guests", numberOfGuests);

        formData.append("Travel Date", selectedDate);

        formData.append(
            "Price Per Person",
            formatPrice(tour.price)
        );

        formData.append(
            "Estimated Total",
            formatPrice(estimatedTotal)
        );

        formData.append(
            "Special Requests",
            requests || "None"
        );

        formData.append(
            "Booking Status",
            "Pending Confirmation"
        );

        formData.append(
            "Submitted At",
            new Date().toISOString()
        );


        // Prevent duplicate submissions

        isSubmitting = true;

        const originalButtonText = submitButton.textContent;

        const formControls = Array.from(
            bookingForm.querySelectorAll(
                "input, select, textarea, button"
            )
        ).filter(control => !control.disabled);

        formControls.forEach(control => {

            control.disabled = true;

        });

        submitButton.textContent = "Submitting Booking...";

        bookingForm.setAttribute("aria-busy", "true");

        showMessage(
            "loading",
            "Processing Your Booking",
            ["Please wait while we submit your booking request."]
        );


        try {

            const response = await fetch(FORMSPREE_URL, {

                method: "POST",

                body: formData,

                headers: {
                    "Accept": "application/json"
                }

            });


            // Successful submission

            if (response.ok) {

                showMessage(

                    "success",

                    "Booking Request Received!",

                    [

                        "Thank you, " + fullName +
                        "! Your booking request has been submitted successfully.",

                        "Booking Reference: " + bookingReference,

                        "Tour: " + tour.name,

                        "Guests: " + numberOfGuests,

                        "Travel Date: " + selectedDate,

                        "Estimated Total: " +
                        formatPrice(estimatedTotal),

                        "Our team will contact you to confirm availability and the final price."

                    ]

                );

                bookingForm.reset();

                selectedTourId = selectedId;

                tourSelect.value = selectedTourId;

                travelDate.min = getLocalDate();

                updateSelectedTour();

            } else {

                const result = await response.json().catch(
                    () => ({})
                );

                const errorMessage =
                    Array.isArray(result.errors)
                        ? result.errors
                            .map(error => error.message)
                            .filter(Boolean)
                            .join(" ")
                        : "";

                showMessage(

                    "error",

                    "Booking Submission Failed",

                    [

                        errorMessage ||
                        "We could not submit your booking request.",

                        "Please check your details and try again."

                    ]

                );

            }

        } catch (error) {

            showMessage(

                "error",

                "Connection Error",

                [

                    "We could not verify whether your booking was received.",

                    "Please check your internet connection. Contact us before retrying if you are unsure."

                ]

            );

            console.error("Booking submission error:", error);

        } finally {

            isSubmitting = false;

            formControls.forEach(control => {

                control.disabled = false;

            });

            submitButton.textContent = originalButtonText;

            bookingForm.removeAttribute("aria-busy");

        }

    });


    // Initialise booking page

    updateSelectedTour();

});
