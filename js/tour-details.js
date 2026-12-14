
const tours = [
    {
        id: "tokeh-beach",
        name: "Tokeh Beach Escape",
        image: "tokeh-beach.jpg",
        theme: "Beach relaxation",
        highlights: [
            "Relax on the sandy coastline",
            "Enjoy ocean views"
        ],
        price: 900
    },
    {
        id: "bunce-island",
        name: "Bunce Island Heritage Tour",
        image: "bunce-island.jpg",
        theme: "History and heritage",
        highlights: [
            "Learn about the history of the island",
            "Explore heritage sites with a guide"
        ],
        price: 1500
    },
    {
        id: "tacugama",
        name: "Tacugama Wildlife Discovery",
        image: "tacugama.jpg",
        theme: "Wildlife conservation",
        highlights: [
            "Learn about chimpanzee conservation",
            "Join an authorized sanctuary visit"
        ],
        price: 800
    },
    {
        id: "banana-island",
        name: "Banana Island Escape",
        image: "banana-island.jpg",
        theme: "Island life",
        highlights: [
            "Discover island scenery and village life",
            "Explore the coastline"
        ],
        price: 1900
    },
    {
        id: "mambo-waterfall",
        name: "Mambo Waterfall Adventure",
        image: "mambo-waterfall.jpg",
        theme: "Waterfall exploration",
        highlights: [
            "Explore forest trails with a guide",
            "Enjoy waterfall scenery"
        ],
        price: 1300
    },
    {
        id: "tiwai-island",
        name: "Tiwai Island Eco Expedition",
        image: "tiwia-island.jpg",
        theme: "Forest wildlife",
        highlights: [
            "Explore forest habitats with a guide",
            "Look for wildlife responsibly"
        ],
        price: 2800
    },
    {
        id: "outamba-kilimi",
        name: "Outamba-Kilimi Safari",
        image: "outamba-park.jpg",
        theme: "Nature discovery",
        highlights: [
            "Explore park landscapes with a guide",
            "Observe wildlife from a safe distance"
        ],
        price: 2600
    },
    {
        id: "gola-rainforest",
        name: "Gola Rainforest Explorer",
        image: "Gola-Rainforest.jpg",
        theme: "Rainforest discovery",
        highlights: [
            "Explore forest trails",
            "Learn about rainforest conservation"
        ],
        price: 2300
    },
    {
        id: "river-number-two",
        name: "River Number Two Beach",
        image: "river-number-two.jpg",
        theme: "Coastal scenery",
        highlights: [
            "Explore the beach and river scenery",
            "Relax by the coast"
        ],
        price: null
    },
    {
        id: "mozza",
        name: "Mozza Beach Resort",
        image: "mozza.jpg",
        theme: "Resort relaxation",
        highlights: [
            "Enjoy coastal scenery",
            "Explore available resort activities"
        ],
        price: null
    },
    {
        id: "bureh-beach",
        name: "Bureh Beach",
        image: "bureh-beach.jpg",
        theme: "Surf and coast",
        highlights: [
            "Explore the shoreline",
            "Ask about supervised surfing"
        ],
        price: null
    },
    {
        id: "lakka-beach",
        name: "Lakka Beach",
        image: "lakaka-beach.jpg",
        theme: "Beach relaxation",
        highlights: [
            "Walk along the shoreline",
            "Enjoy coastal views"
        ],
        price: null
    },
    {
        id: "aberdeen-beach",
        name: "Aberdeen Beach",
        image: "aberdeen-beach.jpg",
        theme: "City coastline",
        highlights: [
            "Explore the beachfront",
            "Enjoy coastal scenery"
        ],
        price: null
    },
    {
        id: "estuary-resort",
        name: "Estuary Resort",
        image: "estuary-resort.jpg",
        theme: "Nature retreat",
        highlights: [
            "Explore the surroundings",
            "Enjoy a relaxed visit"
        ],
        price: null
    },
    {
        id: "leicester-peak",
        name: "Leicester Peak",
        image: "leicester-peak.jpg",
        theme: "Hilltop views",
        highlights: [
            "Explore accessible viewpoints",
            "Enjoy panoramic scenery"
        ],
        price: null
    },
    {
        id: "bonthe-island",
        name: "Bonthe Island",
        image: "bonthe - island.jpg",
        theme: "Island culture",
        highlights: [
            "Explore local heritage",
            "Discover island scenery"
        ],
        price: null
    },

    // TOUR PACKAGES

    {
        id: "discover-freetown",
        name: "Discover Freetown",
        image: "leicester-peak.jpg",
        theme: "City discovery",
        highlights: [
            "Explore city landmarks and museums",
            "Visit coastal viewpoints"
        ],
        price: 1200,
        duration: "2 Days / 1 Night",
        location: "City tour, museums, beaches"
    },
    {
        id: "beach-escape",
        name: "Beach Escape",
        image: "tokeh-beach.jpg",
        theme: "Beach relaxation",
        highlights: [
            "Relax at Tokeh Beach",
            "Explore River Number Two Beach"
        ],
        price: 900,
        duration: "2 Days / 1 Night",
        location: "Tokeh & River No. 2"
    },
    {
        id: "heritage-tour",
        name: "Heritage Tour",
        image: "bunce-island.jpg",
        theme: "History and heritage",
        highlights: [
            "Learn about the history of the island",
            "Explore heritage sites with a guide"
        ],
        price: 1500,
        duration: "2 Days / 1 Night",
        location: "Bunce Island, historic sites"
    },
    {
        id: "nature-wildlife",
        name: "Nature & Wildlife",
        image: "tacugama.jpg",
        theme: "Wildlife conservation",
        highlights: [
            "Learn about chimpanzee conservation",
            "Join an authorized sanctuary visit"
        ],
        price: 800,
        duration: "2 Days / 1 Night",
        location: "Tacugama Sanctuary, wildlife walk"
    },
    {
        id: "island-getaway",
        name: "Island Getaway",
        image: "banana-island.jpg",
        theme: "Island life",
        highlights: [
            "Discover island scenery and village life",
            "Explore the coastline"
        ],
        price: 3500,
        duration: "4 Days / 3 Nights",
        location: "Banana Island"
    },
    {
        id: "mountain-adventure",
        name: "Mountain Adventure",
        image: "leicester-peak.jpg",
        theme: "Mountain hiking",
        highlights: [
            "Plan a guided hike in the Loma Mountains",
            "Enjoy mountain scenery"
        ],
        price: 1300,
        duration: "3 Days / 2 Nights",
        location: "Loma Mountains, hiking"
    },
    {
        id: "tiwai-eco-expedition",
        name: "Tiwai Island Eco Expedition",
        image: "tiwia-island.jpg",
        theme: "Forest wildlife",
        highlights: [
            "Explore forest habitats with a guide",
            "Look for wildlife responsibly"
        ],
        price: 2800,
        duration: "4 Days / 3 Nights",
        location: "Wildlife, river walks & canoe"
    },
    {
        id: "outamba-safari",
        name: "Outamba-Kilimi Safari",
        image: "outamba-park.jpg",
        theme: "Nature discovery",
        highlights: [
            "Explore park landscapes with a guide",
            "Observe wildlife from a safe distance"
        ],
        price: 2600,
        duration: "4 Days / 3 Nights",
        location: "National park, wildlife & nature"
    },
    {
        id: "gola-explorer",
        name: "Gola Rainforest Explorer",
        image: "Gola-Rainforest.jpg",
        theme: "Rainforest discovery",
        highlights: [
            "Explore forest trails",
            "Learn about rainforest conservation"
        ],
        price: 2200,
        duration: "5 Days / 4 Nights",
        location: "Rainforest, guided nature trails"
    }
];


document.addEventListener("DOMContentLoaded", function () {

    const $ = selector => document.querySelector(selector);

    function put(selector, value) {

        const element = $(selector);

        if (element) {
            element.textContent = value;
        }

    }

    function tourURL(id) {

        return "tour-details.html?id=" +
            encodeURIComponent(id);

    }


    // GET SELECTED TOUR

    const params = new URLSearchParams(
        window.location.search
    );

    const id = params.get("id") || "tokeh-beach";

    const tour = tours.find(item => item.id === id);


    // MOBILE NAVIGATION

    const menu = $("#menuBtn");
    const nav = $("#navLinks");

    function setMenu(open) {

        if (!menu || !nav) return;

        nav.classList.toggle("show", open);
        nav.classList.toggle("open", open);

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

        link.addEventListener("click", () => setMenu(false));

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


    // NAVIGATION SEARCH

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

        <p>Search destinations and tour packages.</p>

        <div class="search-input-row">

            <input
                type="search"
                placeholder="Search destinations or packages..."
                aria-label="Search tours"
                autocomplete="off"
            >

            <button
                type="button"
                class="search-close"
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

    const input = dialog.querySelector("input");

    const results = dialog.querySelector(".search-results");


    function renderSearch() {

        const query = input.value.trim().toLowerCase();

        const matches = query

            ? tours.filter(item => {

                const text = [

                    item.name,
                    item.theme,
                    item.location || "",
                    "Sierra Leone"

                ].join(" ").toLowerCase();

                return query.split(/\s+/).every(word =>

                    text.includes(word)

                );

            })

            : tours.slice(0, 5);


        results.replaceChildren();


        const label = document.createElement("p");

        label.className = "search-empty";

        label.textContent = query

            ? `${matches.length} tour(s) found`

            : "POPULAR DESTINATIONS";

        results.append(label);


        matches.forEach(item => {

            const link = document.createElement("a");

            link.className = "search-result";

            link.href = tourURL(item.id);


            const image = document.createElement("img");

            image.src = "images/" + item.image;

            image.alt = "";

            image.loading = "lazy";

            image.onerror = () => {

                image.hidden = true;

            };


            const info = document.createElement("div");

            const title = document.createElement("strong");

            title.textContent = item.name;


            const detail = document.createElement("small");

            detail.textContent = item.theme;


            const arrow = document.createElement("span");

            arrow.className = "search-arrow";

            arrow.textContent = "↗";

            arrow.setAttribute("aria-hidden", "true");


            info.append(title, detail);

            link.append(image, info, arrow);

            results.append(link);

        });

    }


    document.querySelectorAll(".search-btn").forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (dialog.open) return;

            setMenu(false);

            input.value = "";

            renderSearch();

            dialog.showModal();

            input.focus();

        });

    });


    dialog.querySelector(".search-close")
        .addEventListener("click", function () {

            dialog.close();

        });


    input.addEventListener("input", renderSearch);


    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            results.querySelector("a")?.click();

        }

    });


    dialog.addEventListener("click", function (event) {

        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {

            dialog.close();

        }

    });


    // INVALID TOUR ID

    if (!tour) {

        document.title = "Tour Not Found | Wanderly";

        $("main").innerHTML = `

            <section class="section-wrap"
                     style="padding-block:60px">

                <h1>Tour Not Found</h1>

                <p>
                    Please select a valid destination or package.
                </p>

                <br>

                <a class="button" href="packages.html">
                    Browse Packages →
                </a>

            </section>

        `;

        return;

    }


    // UPDATE PAGE TITLE

    document.title =
        tour.name + " | Wanderly Travel & Tours";

    const description = $('meta[name="description"]');

    if (description) {

        description.content =
            tour.highlights.join(". ");

    }


    // DYNAMIC HERO SECTION

    const heroTitle = $(".hero-copy h1");

    const words = tour.name.split(" ");

    const lastWord = words.pop();

    const emphasis = document.createElement("em");

    emphasis.textContent = lastWord;

    heroTitle.replaceChildren(

        document.createTextNode(words.join(" ") + " "),

        emphasis

    );


    put(
        ".hero-copy p:last-child",
        tour.theme + " in Sierra Leone."
    );

    put(".breadcrumb strong", tour.name);

    put(".tour-summary h2", tour.name);

    put(
        ".location",
        "⌖ " + (tour.location || "Sierra Leone")
    );

    put(
        ".summary-text",
        tour.highlights.join(". ") +
        ". Contact Wanderly to confirm arrangements."
    );


    // DYNAMIC IMAGE GALLERY

    const images = [
        "images/" + tour.image
    ];

    if (
        id === "tokeh-beach" ||
        id === "beach-escape"
    ) {

        images.push(
            "images/tokeh-beach2.jpg",
            "images/river-number-two.jpg"
        );

    }


    const heroPhoto = $(".hero-photo");

    heroPhoto.style.backgroundImage =
        `url("${images[0]}")`;

    heroPhoto.setAttribute("aria-label", tour.name);


    const mainPhoto = $(".gallery-main");

    const thumbnails = $(".gallery-thumbs");

    let currentImage = 0;

    thumbnails.replaceChildren();


    function showImage(index) {

        currentImage =
            (index + images.length) % images.length;

        mainPhoto.src = images[currentImage];

        mainPhoto.alt =
            tour.name + " — Photo " + (currentImage + 1);


        thumbnails.querySelectorAll("button")
            .forEach((button, position) => {

                const selected =
                    position === currentImage;

                button.classList.toggle(
                    "selected",
                    selected
                );

                button.setAttribute(
                    "aria-pressed",
                    String(selected)
                );

            });

    }


    images.forEach((src, index) => {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "thumb";

        button.dataset.image = src;

        button.setAttribute(
            "aria-label",
            "Show photo " + (index + 1)
        );


        const image = document.createElement("img");

        image.src = src;

        image.alt = "";

        button.append(image);


        button.addEventListener("click", function () {

            showImage(index);

        });


        thumbnails.append(button);

    });


    showImage(0);


    // GALLERY PREVIOUS AND NEXT BUTTONS

    if (images.length > 1) {

        const stage = document.createElement("div");

        stage.className = "gallery-stage";

        mainPhoto.before(stage);

        stage.append(mainPhoto);


        const previous = document.createElement("button");

        previous.type = "button";

        previous.className = "gallery-arrow prev";

        previous.textContent = "‹";

        previous.setAttribute(
            "aria-label",
            "Previous photo"
        );


        const next = document.createElement("button");

        next.type = "button";

        next.className = "gallery-arrow next";

        next.textContent = "›";

        next.setAttribute(
            "aria-label",
            "Next photo"
        );


        previous.addEventListener("click", function () {

            showImage(currentImage - 1);

        });


        next.addEventListener("click", function () {

            showImage(currentImage + 1);

        });


        stage.append(previous, next);

    }


    // QUICK FACTS

    const facts = document.querySelectorAll(
        ".quick-facts strong"
    );

    const factValues = [

        tour.duration ||
            (id === "tokeh-beach" ? "2 Days" : "To confirm"),

        "To confirm",

        tour.location || "Sierra Leone",

        "To confirm"

    ];


    factValues.forEach((value, index) => {

        if (facts[index]) {

            facts[index].textContent = value;

        }

    });


    // DYNAMIC TOUR PRICE

    const price = tour.price === null

        ? "Request a quote"

        : "From SLE " +
          tour.price.toLocaleString() +
          " / person";


    put(".price-row strong", price);

    put(
        ".price-row > div > small",
        tour.price === null
            ? "CONTACT US FOR PRICING"
            : "SAMPLE TOUR PRICE"
    );


    // TOUR INFORMATION CARDS

    const cards = document.querySelectorAll(
        ".details-grid .info-card"
    );


    function updateList(element, items) {

        if (!element) return;

        element.replaceChildren();

        items.forEach(item => {

            const li = document.createElement("li");

            li.textContent = item;

            element.append(li);

        });

    }


    // TOUR HIGHLIGHTS

    updateList(

        cards[0]?.querySelector("ul"),

        tour.highlights

    );


    // DYNAMIC ITINERARY

    const itinerary = cards[1];

    if (itinerary) {

        itinerary.querySelectorAll(".itinerary-item")
            .forEach(item => item.remove());


        const days = parseInt(tour.duration) || 2;


        for (let day = 0; day < days; day++) {

            const item = document.createElement("div");

            item.className = "itinerary-item";


            const label = document.createElement("b");

            label.textContent =
                "PROPOSED DAY " +
                String(day + 1).padStart(2, "0");


            const title = document.createElement("h4");

            if (day === 0) {

                title.textContent =
                    "Arrival & Orientation";

            } else if (day === days - 1) {

                title.textContent =
                    "Explore & Return";

            } else {

                title.textContent =
                    "Guided Exploration";

            }


            const description = document.createElement("p");

            description.textContent =

                tour.highlights[
                    day % tour.highlights.length
                ] +

                ". Timing to be confirmed.";


            item.append(label, title, description);

            itinerary.append(item);

        }

    }


    // WHAT'S INCLUDED

    updateList(

        cards[2]?.querySelector("ul"),

        [

            "Tour coordination — confirm availability",

            "Transport and guide arrangements — confirm",

            "Travel support — confirm"

        ]

    );


    put(
        ".muted-note",
        "Confirm meals, accommodation, entrance fees " +
        "and transport before booking."
    );


    // BEFORE YOU GO

    put(
        ".before-card p",
        "Confirm access, weather, suitable clothing " +
        "and any required permits before travelling."
    );


    // GUEST EXPERIENCES

    put(
        ".review-card .eyebrow",
        "GUEST EXPERIENCES"
    );

    put(
        ".stars",
        "Reviews not yet verified"
    );

    put(
        ".quote",
        "Guest feedback will appear here when available."
    );

    put(".review-card small", "");


    // RELATED DESTINATIONS

    const relatedContainer = $(".related-cards");

    relatedContainer.replaceChildren();


    const relatedTours = tours

        .filter(item => item.id !== id)

        .sort((a, b) =>

            Number(b.theme === tour.theme) -

            Number(a.theme === tour.theme)

        )

        .slice(0, 3);


    relatedTours.forEach(item => {

        const link = document.createElement("a");

        link.className = "related-card";

        link.href = tourURL(item.id);


        const image = document.createElement("img");

        image.src = "images/" + item.image;

        image.alt = item.name;

        image.loading = "lazy";


        const info = document.createElement("span");


        const title = document.createElement("strong");

        title.textContent = item.name;


        const detail = document.createElement("small");

        detail.textContent = "Explore more →";


        info.append(title, detail);

        link.append(image, info);

        relatedContainer.append(link);

    });


    // BOTTOM CALL TO ACTION

    put(
        ".bottom-cta h2",
        "Ready for " + tour.name + "?"
    );

    put(
        ".bottom-cta p",
        "Let Wanderly help you plan your next adventure."
    );


    // BOOKING CONNECTION

    document.querySelectorAll('a[href="booking.html"]')
        .forEach(link => {

            link.href =

                "booking.html?id=" +

                encodeURIComponent(tour.id);

        });


    // FOOTER DESTINATION LINKS

    const footerIds = {

        "Tokeh Beach": "tokeh-beach",

        "Banana Island": "banana-island",

        "River Number Two Beach": "river-number-two",

        "Bunce Island": "bunce-island",

        "Tacugama Sanctuary": "tacugama"

    };


    document.querySelectorAll(".footer-column a")
        .forEach(link => {

            const name = link.textContent.trim();

            const destinationId = footerIds[name];

            if (destinationId) {

                link.href = tourURL(destinationId);

            }

        });

});
