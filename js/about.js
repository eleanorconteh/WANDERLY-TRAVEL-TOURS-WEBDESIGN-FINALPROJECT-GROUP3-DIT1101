document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION

    const menu = document.getElementById("menuBtn");
    const nav = document.getElementById("navLinks");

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


    // CLOSE MOBILE MENU WITH ESCAPE

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            setMenu(false);

        }

    });


    // SEARCH BUTTONS

    const buttons = document.querySelectorAll(
        ".search-btn, .nav-search"
    );

    if (!buttons.length) return;


    // CREATE SEARCH WINDOW

    const dialog = document.createElement("dialog");

    dialog.className = "about-search";

    dialog.setAttribute("aria-labelledby", "searchTitle");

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


    // SEARCH ELEMENTS

    const input = dialog.querySelector("input");

    const results = dialog.querySelector(".search-results");


    // DISPLAY SEARCH RESULTS

    function render() {

        const query = input.value.trim().toLowerCase();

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


        results.replaceChildren();


        // SEARCH RESULT COUNTER

        const label = document.createElement("p");

        label.className = "search-empty";

        label.textContent = query

            ? (
                items.length
                    ? `${items.length} destination(s) found`
                    : "No destinations found."
            )

            : "POPULAR DESTINATIONS";

        results.append(label);


        // CREATE DESTINATION RESULTS

        items.forEach(([id, name, category, file]) => {

            const link = document.createElement("a");

            link.className = "search-result";

            link.href =
                "tour-details.html?id=" +
                encodeURIComponent(id);


            // DESTINATION IMAGE

            const image = document.createElement("img");

            image.src = "images/" + file;

            image.alt = "";

            image.loading = "lazy";

            image.onerror = function () {

                image.hidden = true;

            };


            // DESTINATION INFORMATION

            const info = document.createElement("div");

            const title = document.createElement("strong");

            title.textContent = name;


            const detail = document.createElement("small");

            detail.textContent =
                "Sierra Leone · " + category;


            // DESTINATION ARROW

            const arrow = document.createElement("span");

            arrow.className = "search-arrow";

            arrow.textContent = "↗";


            info.append(title, detail);

            link.append(image, info, arrow);

            results.append(link);

        });

    }


    // OPEN SEARCH WINDOW

    buttons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (dialog.open) return;

            setMenu(false);

            input.value = "";

            render();

            dialog.showModal();

            input.focus();

        });

    });


    // CLOSE SEARCH WINDOW

    dialog.querySelector(".search-close")
        .addEventListener("click", function () {

            dialog.close();

        });


    // CLOSE WHEN CLICKING OUTSIDE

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


    // LIVE SEARCH

    input.addEventListener("input", render);


    // OPEN FIRST RESULT WITH ENTER

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            results.querySelector("a")?.click();

        }

    });

});