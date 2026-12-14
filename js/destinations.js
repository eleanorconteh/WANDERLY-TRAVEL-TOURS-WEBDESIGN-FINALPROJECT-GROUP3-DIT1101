document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const destinationCards = document.querySelectorAll(".destination-card");
    const destinationGrid = document.getElementById("destinationGrid");
    const escapeCards = document.querySelectorAll(".escape-card");
    const destinationsSection = document.querySelector(".destinations-section");

    if (!destinationGrid) return;

    // Destination IDs

    const destinationIds = {
        "Tokeh Beach": "tokeh-beach",
        "Bunce Island": "bunce-island",
        "Tacugama Sanctuary": "tacugama",
        "River Number Two Beach": "river-number-two",
        "Banana Island": "banana-island",
        "Mozza Beach Resort": "mozza",
        "Mambo Waterfall": "mambo-waterfall",
        "Bureh Beach": "bureh-beach",
        "Tiwai Island": "tiwai-island",
        "Gola Rainforest": "gola-rainforest",
        "Lakka Beach": "lakka-beach",
        "Aberdeen Beach": "aberdeen-beach",
        "Estuary Resort": "estuary-resort",
        "Leicester Peak": "leicester-peak",
        "Outamba-Kilimi Park": "outamba-kilimi",
        "Bonthe Island": "bonthe-island"
    };

    // Dynamic destination links

    function getDestinationURL(id) {
        return "tour-details.html?id=" + encodeURIComponent(id);
    }

    destinationCards.forEach(card => {

        const title = card.querySelector("h3");

        const destinationId =
            card.dataset.id ||
            destinationIds[title?.textContent.trim()];

        if (!destinationId) return;

        const url = getDestinationURL(destinationId);

        card.dataset.id = destinationId;
        card.style.cursor = "pointer";

        if (card.tagName === "A") {

            card.href = url;

        } else {

            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "link");

            card.addEventListener("click", function () {
                window.location.href = url;
            });

            card.addEventListener("keydown", function (event) {

                if (event.key === "Enter" || event.key === " ") {

                    event.preventDefault();
                    window.location.href = url;

                }

            });

        }

        const image = card.querySelector("img");

        if (image) {
            image.loading = "lazy";
        }

    });


    // Destination counter

    let destinationCounter = document.getElementById(
        "destinationCounter"
    );

    if (!destinationCounter) {

        destinationCounter = document.createElement("p");

        destinationCounter.id = "destinationCounter";

        destinationCounter.style.cssText = `
            text-align: center;
            color: #397D52;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 20px;
        `;

        destinationGrid.before(destinationCounter);

    }

    destinationCounter.setAttribute("aria-live", "polite");


    // Empty category message

    let emptyMessage = document.getElementById(
        "emptyDestinations"
    );

    if (!emptyMessage) {

        emptyMessage = document.createElement("p");

        emptyMessage.id = "emptyDestinations";

        emptyMessage.textContent =
            "No destinations found in this category.";

        emptyMessage.style.cssText = `
            text-align: center;
            padding: 30px;
            color: #666;
            font-size: 14px;
            display: none;
        `;

        destinationGrid.after(emptyMessage);

    }


    // Destination filtering

    function filterDestinations(category) {

        let visibleCount = 0;

        filterButtons.forEach(button => {

            const isActive =
                button.dataset.filter === category;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        destinationCards.forEach(card => {

            const categories =
                (card.dataset.category || "").split(/\s+/);

            const matches =
                category === "all" ||
                categories.includes(category);

            card.style.display = matches ? "block" : "none";

            if (matches) {
                visibleCount++;
            }

        });

        destinationCounter.textContent =
            `Showing ${visibleCount} of ${destinationCards.length} destinations`;

        emptyMessage.style.display =
            visibleCount === 0 ? "block" : "none";

    }


    // Filter button events

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterDestinations(this.dataset.filter);

        });

    });


    // Travel category cards

    const escapeCategories = {
        "BEACH ESCAPES": "beach",
        "NATURE & WILDLIFE": "nature",
        "CULTURE & HERITAGE": "culture"
    };

    escapeCards.forEach(card => {

        const title = card.querySelector("h3");

        const category =
            card.dataset.filter ||
            escapeCategories[title?.textContent.trim().toUpperCase()];

        if (!category) return;

        card.style.cursor = "pointer";

        if (card.tagName !== "A" && card.tagName !== "BUTTON") {

            card.setAttribute("tabindex", "0");
            card.setAttribute("role", "button");

        }

        function selectCategory(event) {

            event.preventDefault();

            filterDestinations(category);

            if (destinationsSection) {

                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                destinationsSection.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        }

        card.addEventListener("click", selectCategory);

        card.addEventListener("keydown", function (event) {

            if (event.key === "Enter" || event.key === " ") {

                selectCategory(event);

            }

        });

    });


    // Popular destinations footer links

    document.querySelectorAll(".footer-column a")
        .forEach(link => {

            const name = link.textContent.trim();

            const destinationId = destinationIds[name];

            if (destinationId) {

                link.href = getDestinationURL(destinationId);

            }

        });


    // Read category from URL

    const urlParams = new URLSearchParams(
        window.location.search
    );

    const selectedCategory = urlParams.get("category");

    const validCategories = [
        "all",
        "beach",
        "island",
        "nature",
        "culture"
    ];

    if (validCategories.includes(selectedCategory)) {

        filterDestinations(selectedCategory);

    } else {

        filterDestinations("all");

    }

});