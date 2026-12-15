
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    function closeMenu() {
        if (!menuBtn || !navLinks) return;

        navLinks.classList.remove("show");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
    }

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuBtn.textContent = isOpen ? "×" : "☰";

            menuBtn.setAttribute("aria-expanded", String(isOpen));

            menuBtn.setAttribute(
                "aria-label",
                isOpen ? "Close menu" : "Open menu"
            );

        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {
                closeMenu();
            }

        });

    }


    // NEWSLETTER - FORMSPREE

    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {

        const endpoint = "https://formspree.io/f/maejjoba";

        const email = newsletterForm.querySelector(
            'input[type="email"]'
        );

        const button = newsletterForm.querySelector(
            'button[type="submit"]'
        );

        let status = document.getElementById("newsletterMessage");

        if (!status) {

            status = document.createElement("div");

            status.id = "newsletterMessage";

            status.setAttribute("role", "status");

            status.setAttribute("aria-live", "polite");

            status.hidden = true;

            newsletterForm.after(status);

        }

        newsletterForm.action = endpoint;
        newsletterForm.method = "POST";

        email.name = "email";

        let isSubmitting = false;


        function showNewsletterMessage(type, message) {

            status.className = "newsletter-status " + type;

            status.textContent = message;

            status.hidden = false;

        }


        newsletterForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            if (isSubmitting) return;

            if (!newsletterForm.reportValidity()) return;


            // Prepare newsletter information

            const formData = new FormData(newsletterForm);

            formData.set("email", email.value.trim());

            formData.set(
                "_subject",
                "New Wanderly Newsletter Subscription"
            );

            formData.set("source", "Wanderly Home Page");

            formData.set(
                "Submitted At",
                new Date().toISOString()
            );


            // Prevent duplicate submissions

            isSubmitting = true;

            const originalButtonText = button.textContent;

            button.disabled = true;

            email.disabled = true;

            button.textContent = "Subscribing...";

            newsletterForm.setAttribute("aria-busy", "true");


            showNewsletterMessage(
                "loading",
                "Please wait while we process your subscription."
            );


            try {

                const response = await fetch(endpoint, {

                    method: "POST",

                    body: formData,

                    headers: {
                        "Accept": "application/json"
                    }

                });


                if (response.ok) {

                    newsletterForm.reset();

                    showNewsletterMessage(

                        "success",

                        "Thank you! Your newsletter subscription request has been received."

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

                    showNewsletterMessage(

                        "error",

                        errors ||
                        "Subscription failed. Please try again."

                    );

                }

            } catch (error) {

                showNewsletterMessage(

                    "error",

                    "We could not verify your subscription. Please check your internet connection before retrying."

                );

                console.error("Newsletter error:", error);

            } finally {

                isSubmitting = false;

                button.disabled = false;

                email.disabled = false;

                button.textContent = originalButtonText;

                newsletterForm.removeAttribute("aria-busy");

            }

        });

    }


    // DESTINATION DATA

    const destinations = [

        {
            id: "tokeh-beach",
            name: "Tokeh Beach",
            location: "Sierra Leone",
            category: "Beach Relaxation",
            image: "tokeh-beach2.jpg"
        },

        {
            id: "banana-island",
            name: "Banana Island",
            location: "Sierra Leone",
            category: "Island Adventure",
            image: "banana-island.jpg"
        },

        {
            id: "river-number-two",
            name: "River Number Two Beach",
            location: "Sierra Leone",
            category: "Beach Nature",
            image: "river-number-two.jpg"
        },

        {
            id: "bunce-island",
            name: "Bunce Island",
            location: "Sierra Leone",
            category: "History Culture Heritage",
            image: "bunce-island.jpg"
        },

        {
            id: "tacugama",
            name: "Tacugama Sanctuary",
            location: "Freetown, Sierra Leone",
            category: "Wildlife Nature",
            image: "tacugama.jpg"
        },

        {
            id: "mambo-waterfall",
            name: "Mambo Waterfall",
            location: "Sierra Leone",
            category: "Nature Adventure",
            image: "mambo-waterfall.jpg"
        },

        {
            id: "mozza",
            name: "Mozza Beach Resort",
            location: "York, Sierra Leone",
            category: "Beach Relaxation Resort",
            image: "mozza.jpg"
        },

        {
            id: "bureh-beach",
            name: "Bureh Beach",
            location: "Sierra Leone",
            category: "Beach Surfing Adventure",
            image: "bureh-beach.jpg"
        },

        {
            id: "tiwai-island",
            name: "Tiwai Island",
            location: "Sierra Leone",
            category: "Island Wildlife Nature",
            image: "tiwia-island.jpg"
        },

        {
            id: "gola-rainforest",
            name: "Gola Rainforest",
            location: "Sierra Leone",
            category: "Forest Wildlife Nature",
            image: "Gola-Rainforest.jpg"
        },

        {
            id: "lakka-beach",
            name: "Lakka Beach",
            location: "Sierra Leone",
            category: "Beach Relaxation",
            image: "lakaka-beach.jpg"
        },

        {
            id: "aberdeen-beach",
            name: "Aberdeen Beach",
            location: "Freetown, Sierra Leone",
            category: "Beach Relaxation",
            image: "aberdeen-beach.jpg"
        },

        {
            id: "estuary-resort",
            name: "Estuary Resort",
            location: "Sierra Leone",
            category: "Resort Nature Relaxation",
            image: "estuary-resort.jpg"
        },

        {
            id: "leicester-peak",
            name: "Leicester Peak",
            location: "Freetown, Sierra Leone",
            category: "Mountain Nature Adventure",
            image: "leicester-peak.jpg"
        },

        {
            id: "outamba-kilimi",
            name: "Outamba-Kilimi Park",
            location: "Sierra Leone",
            category: "Wildlife National Park Nature",
            image: "outamba-park.jpg"
        },

        {
            id: "bonthe-island",
            name: "Bonthe Island",
            location: "Sierra Leone",
            category: "Island Culture Heritage",
            image: "bonthe - island.jpg"
        }

    ];


    // SEARCH BUTTONS

    const searchButtons = document.querySelectorAll(
        ".search-btn, .nav-search"
    );

    if (!searchButtons.length) return;


    // CREATE SEARCH WINDOW

    const modal = document.createElement("div");

    modal.id = "wanderlySearch";

    modal.className = "wanderly-search";

    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = `

        <div class="search-backdrop"></div>

        <div class="search-dialog"
             role="dialog"
             aria-modal="true"
             aria-labelledby="searchTitle">

            <h2 id="searchTitle">
                Find Your Next Adventure
            </h2>

            <div class="search-input-row">

                <input
                    type="search"
                    id="wanderlySearchInput"
                    placeholder="Search destinations..."
                    aria-label="Search destinations"
                    autocomplete="off"
                >

                <button
                    type="button"
                    class="search-close"
                    id="closeWanderlySearch"
                    aria-label="Close search">
                    ×
                </button>

            </div>

            <div
                class="search-results"
                id="wanderlySearchResults"
                aria-live="polite">
            </div>

        </div>

    `;

    document.body.appendChild(modal);


    // SEARCH RESULT STYLES

    const styles = document.createElement("style");

    styles.textContent = `

        .search-result {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px 8px;
            border-bottom: 1px solid #ddd;
            border-radius: 6px;
            transition: background 0.25s;
        }

        .search-result:hover,
        .search-result:focus-visible {
            background: #EAF5DC;
        }

        .search-result img {
            width: 65px;
            height: 55px;
            object-fit: cover;
            border-radius: 6px;
        }

        .search-result-info {
            flex: 1;
            min-width: 0;
        }

        .search-result-info strong {
            display: block;
            color: #003B3B;
            font-size: 15px;
            font-family: 'Playfair Display', serif;
        }

        .search-result-info small {
            display: block;
            color: #666;
            font-size: 11px;
            margin-top: 4px;
        }

        .search-category {
            display: block;
            font-size: 10px;
            color: #39864c;
            margin-top: 4px;
        }

        .search-arrow {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 28px;
            height: 28px;
            flex-shrink: 0;
            border-radius: 50%;
            background: #A8E86D;
            color: #003B3B;
        }

        .search-label {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
            color: #666;
            margin: 15px 0 8px;
        }

        .search-dialog {
            max-height: calc(100vh - 130px);
            overflow-y: auto;
        }

        @media (max-width: 600px) {

            .search-dialog {
                top: 85px;
                left: 5%;
                right: 5%;
                width: 90%;
                max-height: calc(100vh - 100px);
            }

            .search-result img {
                width: 55px;
                height: 50px;
            }

        }

    `;

    document.head.appendChild(styles);


    // SEARCH ELEMENTS

    const input = document.getElementById(
        "wanderlySearchInput"
    );

    const results = document.getElementById(
        "wanderlySearchResults"
    );

    const closeButton = document.getElementById(
        "closeWanderlySearch"
    );

    let previousFocus = null;

    let previousOverflow = "";


    // DISPLAY SEARCH RESULTS

    function displayDestinations(items, title) {

        results.replaceChildren();

        if (items.length === 0) {

            const message = document.createElement("p");

            message.className = "search-empty";

            message.textContent =
                "No destinations found. Try another search.";

            results.appendChild(message);

            return;

        }

        const heading = document.createElement("p");

        heading.className = "search-label";

        heading.textContent = title;

        results.appendChild(heading);


        items.forEach(destination => {

            const link = document.createElement("a");

            link.className = "search-result";

            link.href =
                "tour-details.html?id=" +
                encodeURIComponent(destination.id);


            const image = document.createElement("img");

            image.src = "images/" + destination.image;

            image.alt = destination.name;

            image.loading = "lazy";

            image.addEventListener("error", function () {

                image.style.display = "none";

            });


            const info = document.createElement("div");

            info.className = "search-result-info";


            const name = document.createElement("strong");

            name.textContent = destination.name;


            const location = document.createElement("small");

            location.textContent = "⌖ " + destination.location;


            const category = document.createElement("span");

            category.className = "search-category";

            category.textContent = destination.category;


            const arrow = document.createElement("span");

            arrow.className = "search-arrow";

            arrow.textContent = "↗";

            arrow.setAttribute("aria-hidden", "true");


            info.append(name, location, category);

            link.append(image, info, arrow);

            results.appendChild(link);

        });

    }


    // OPEN SEARCH WINDOW

    function openSearch() {

        if (modal.classList.contains("active")) return;

        previousFocus = document.activeElement;

        previousOverflow = document.body.style.overflow;

        closeMenu();

        modal.classList.add("active");

        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        input.value = "";

        displayDestinations(
            destinations.slice(0, 5),
            "POPULAR DESTINATIONS"
        );

        input.focus();

    }


    // CLOSE SEARCH WINDOW

    function closeSearch() {

        if (!modal.classList.contains("active")) return;

        modal.classList.remove("active");

        modal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = previousOverflow;

        if (previousFocus) {

            previousFocus.focus();

        }

    }


    // SEARCH BUTTON EVENTS

    searchButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            openSearch();

        });

    });


    // LIVE DESTINATION SEARCH

    input.addEventListener("input", function () {

        const query = input.value.trim().toLowerCase();

        if (!query) {

            displayDestinations(
                destinations.slice(0, 5),
                "POPULAR DESTINATIONS"
            );

            return;

        }

        const words = query.split(/\s+/);

        const matches = destinations.filter(destination => {

            const searchableText = [

                destination.name,
                destination.location,
                destination.category

            ].join(" ").toLowerCase();

            return words.every(word =>
                searchableText.includes(word)
            );

        });

        displayDestinations(

            matches,

            matches.length + " DESTINATION(S) FOUND"

        );

    });


    // OPEN FIRST RESULT WITH ENTER

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            const firstResult = results.querySelector(
                ".search-result"
            );

            if (firstResult) {

                window.location.href = firstResult.href;

            }

        }

    });


    // CLOSE SEARCH BUTTON

    closeButton.addEventListener("click", closeSearch);


    // CLOSE WHEN CLICKING OUTSIDE

    modal.querySelector(".search-backdrop")
        .addEventListener("click", closeSearch);


    // KEYBOARD CONTROLS

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            if (modal.classList.contains("active")) {

                closeSearch();

            } else {

                closeMenu();

            }

        }


        // Keep keyboard focus inside search window

        if (
            event.key === "Tab" &&
            modal.classList.contains("active")
        ) {

            const focusable = modal.querySelectorAll(
                "input, button, a[href]"
            );

            const first = focusable[0];

            const last = focusable[focusable.length - 1];

            if (
                event.shiftKey &&
                document.activeElement === first
            ) {

                event.preventDefault();

                last.focus();

            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {

                event.preventDefault();

                first.focus();

            }

        }

    });

});
