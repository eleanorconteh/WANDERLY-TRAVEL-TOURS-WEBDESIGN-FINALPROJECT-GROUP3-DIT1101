document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menu = document.querySelector("#menuBtn");
    const nav = document.querySelector("#navLinks");

    function setMenu(open) {

        if (!menu || !nav) return;

        nav.classList.toggle("show", open);

        menu.setAttribute("aria-expanded", String(open));

        menu.setAttribute(
            "aria-label",
            open ? "Close menu" : "Open menu"
        );

        menu.textContent = open ? "×" : "☰";

    }

    menu?.addEventListener("click", function () {

        setMenu(!nav?.classList.contains("show"));

    });

    nav?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            setMenu(false);

        });

    });

    document.addEventListener("click", function (event) {

        if (
            !menu?.contains(event.target) &&
            !nav?.contains(event.target)
        ) {

            setMenu(false);

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            setMenu(false);

        }

    });


    // DESTINATION DATA

    const destinations = [

        [
            "tokeh-beach",
            "Tokeh Beach",
            "Beach Relaxation",
            "tokeh-beach2.jpg"
        ],

        [
            "banana-island",
            "Banana Island",
            "Island Adventure",
            "banana-island.jpg"
        ],

        [
            "river-number-two",
            "River Number Two Beach",
            "Beach Nature",
            "river-number-two.jpg"
        ],

        [
            "bunce-island",
            "Bunce Island",
            "Culture History Heritage",
            "bunce-island.jpg"
        ],

        [
            "tacugama",
            "Tacugama Sanctuary",
            "Wildlife Nature",
            "tacugama.jpg"
        ],

        [
            "mambo-waterfall",
            "Mambo Waterfall",
            "Nature Adventure",
            "mambo-waterfall.jpg"
        ],

        [
            "mozza",
            "Mozza Beach Resort",
            "Beach Relaxation Resort York",
            "mozza.jpg"
        ],

        [
            "bureh-beach",
            "Bureh Beach",
            "Beach Surfing",
            "bureh-beach.jpg"
        ],

        [
            "tiwai-island",
            "Tiwai Island",
            "Island Wildlife",
            "tiwia-island.jpg"
        ],

        [
            "gola-rainforest",
            "Gola Rainforest",
            "Forest Wildlife",
            "Gola-Rainforest.jpg"
        ],

        [
            "lakka-beach",
            "Lakka Beach",
            "Beach Relaxation",
            "lakaka-beach.jpg"
        ],

        [
            "aberdeen-beach",
            "Aberdeen Beach",
            "Beach Freetown",
            "aberdeen-beach.jpg"
        ],

        [
            "estuary-resort",
            "Estuary Resort",
            "Beach Nature",
            "estuary-resort.jpg"
        ],

        [
            "leicester-peak",
            "Leicester Peak",
            "Mountain Freetown",
            "leicester-peak.jpg"
        ],

        [
            "outamba-kilimi",
            "Outamba-Kilimi Park",
            "Wildlife Nature",
            "outamba-park.jpg"
        ],

        [
            "bonthe-island",
            "Bonthe Island",
            "Island Heritage",
            "bonthe - island.jpg"
        ]

    ];


    // NAVIGATION SEARCH

    const searchButtons = document.querySelectorAll(
        ".search-btn, .nav-search"
    );

    if (searchButtons.length) {

        const dialog = document.createElement("dialog");

        dialog.className = "about-search";

        dialog.setAttribute(
            "aria-labelledby",
            "searchTitle"
        );

        dialog.innerHTML = `

            <span class="search-kicker">
                EXPLORE SIERRA LEONE
            </span>

            <h2 id="searchTitle">
                Find Your Next Adventure
            </h2>

            <p>
                Search for destinations and experiences.
            </p>

            <div class="search-input-row">

                <input
                    type="search"
                    aria-label="Search destinations"
                    placeholder="Search destinations..."
                    autocomplete="off"
                >

                <button
                    class="search-close"
                    type="button"
                    aria-label="Close search">

                    ×

                </button>

            </div>

            <div
                class="search-results"
                aria-live="polite">
            </div>

        `;

        document.body.append(dialog);

        const searchInput = dialog.querySelector("input");

        const searchResults = dialog.querySelector(
            ".search-results"
        );


        // DISPLAY DESTINATION SEARCH RESULTS

        function renderDestinations() {

            const query = searchInput.value
                .trim()
                .toLowerCase();

            const items = query

                ? destinations.filter(destination =>

                    query.split(/\s+/).every(word =>

                        (
                            destination[1] + " " +
                            destination[2] + " Sierra Leone"
                        ).toLowerCase().includes(word)

                    )

                )

                : destinations.slice(0, 5);


            searchResults.replaceChildren();


            const label = document.createElement("p");

            label.className = "search-empty";

            label.textContent = query

                ? (
                    items.length

                        ? `${items.length} destination(s) found`

                        : "No destinations found."
                )

                : "POPULAR DESTINATIONS";

            searchResults.append(label);


            items.forEach(([id, name, category, file]) => {

                const link = document.createElement("a");

                link.className = "search-result";

                link.href =
                    "tour-details.html?id=" +
                    encodeURIComponent(id);


                const image = document.createElement("img");

                image.src = "images/" + file;

                image.alt = "";

                image.loading = "lazy";

                image.onerror = function () {

                    image.hidden = true;

                };


                const info = document.createElement("div");

                const title = document.createElement("strong");

                title.textContent = name;


                const detail = document.createElement("small");

                detail.textContent =
                    "Sierra Leone · " + category;


                const arrow = document.createElement("span");

                arrow.className = "search-arrow";

                arrow.textContent = "↗";

                arrow.setAttribute("aria-hidden", "true");


                info.append(title, detail);

                link.append(image, info, arrow);

                searchResults.append(link);

            });

        }


        // OPEN NAVIGATION SEARCH

        searchButtons.forEach(button => {

            button.addEventListener("click", function (event) {

                event.preventDefault();

                if (dialog.open) return;

                setMenu(false);

                searchInput.value = "";

                renderDestinations();

                dialog.showModal();

                searchInput.focus();

            });

        });


        // CLOSE NAVIGATION SEARCH

        dialog.querySelector(".search-close")
            .addEventListener("click", function () {

                dialog.close();

            });


        // CLOSE SEARCH WHEN CLICKING OUTSIDE

        dialog.addEventListener("click", function (event) {

            if (event.target === dialog) {

                const rect = dialog.getBoundingClientRect();

                if (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                ) {

                    dialog.close();

                }

            }

        });


        // LIVE DESTINATION SEARCH

        searchInput.addEventListener(
            "input",
            renderDestinations
        );


        // OPEN FIRST SEARCH RESULT

        searchInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                searchResults.querySelector("a")?.click();

            }

        });

    }


    // PACKAGE FILTERING

    const packageCards = [
        ...document.querySelectorAll(".package-card")
    ];

    const filterButtons = [
        ...document.querySelectorAll(".filters button")
    ];

    const packageInput = document.getElementById(
        "packageQuery"
    );

    const packageSearch = document.getElementById(
        "packageSearch"
    );

    const emptyMessage = document.getElementById(
        "emptyPackages"
    );

    const moreLabel = document.querySelector(
        ".more-label"
    );

    let selectedCategory = "all";


    // FILTER PACKAGES BY CATEGORY AND SEARCH

    function filterPackages() {

        const query = packageInput
            ? packageInput.value.trim().toLowerCase()
            : "";

        const words = query.split(/\s+/);

        let visibleCount = 0;


        packageCards.forEach(card => {

            const categories = (
                card.dataset.category || ""
            ).split(/\s+/);


            const searchableText = (

                card.textContent + " " +
                (card.dataset.category || "")

            ).toLowerCase();


            const matchesCategory =

                selectedCategory === "all" ||

                categories.includes(selectedCategory);


            const matchesSearch = words.every(word =>

                searchableText.includes(word)

            );


            const isVisible =
                matchesCategory && matchesSearch;


            card.hidden = !isVisible;


            if (isVisible) {

                visibleCount++;

            }

        });


        // DISPLAY EMPTY MESSAGE

        if (emptyMessage) {

            emptyMessage.hidden = visibleCount !== 0;

        }


        // SHOW OR HIDE MORE PACKAGES HEADING

        if (moreLabel) {

            moreLabel.hidden = !packageCards
                .slice(6)
                .some(card => !card.hidden);

        }

    }


    // CATEGORY BUTTON EVENTS

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            selectedCategory =
                button.dataset.filter || "all";


            filterButtons.forEach(item => {

                const isActive = item === button;

                item.classList.toggle("active", isActive);

                item.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });


            filterPackages();

        });

    });


    // LIVE PACKAGE SEARCH

    packageInput?.addEventListener(
        "input",
        filterPackages
    );


    // PACKAGE SEARCH BUTTON

    packageSearch?.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            filterPackages();

        }
    );


    // INITIALIZE PACKAGE FILTERS

    filterPackages();

});