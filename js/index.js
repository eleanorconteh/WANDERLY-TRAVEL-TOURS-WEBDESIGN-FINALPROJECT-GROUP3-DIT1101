// WANDERLY WEBSITE

document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // NEWSLETTER
    const newsletterForm = document.getElementById("newsletterForm");

    if (newsletterForm) {
        newsletterForm.addEventListener("submit", function (event) {
            event.preventDefault();
            alert("Thank you for subscribing to Wanderly!");
            newsletterForm.reset();
        });
    }

    // DESTINATIONS
    const destinations = [
        { name: "Tokeh Beach", location: "Sierra Leone" },
        { name: "Banana Island", location: "Sierra Leone" },
        { name: "River Number Two Beach", location: "Sierra Leone" },
        { name: "Bunce Island", location: "Sierra Leone" },
        { name: "Tacugama Sanctuary", location: "Freetown, Sierra Leone" },
        { name: "Mambo Waterfall", location: "Sierra Leone" },
        { name: "Mozza Beach Resort", location: "York, Sierra Leone" }
    ];

    // SEARCH ICONS ON BOTH PAGES
    const searchButtons = document.querySelectorAll(
        ".search-btn, .nav-search"
    );

    if (!searchButtons.length) return;

    // CREATE SEARCH WINDOW
    const modal = document.createElement("div");
    modal.id = "wanderlySearch";

    modal.innerHTML = `
        <div class="wanderly-overlay"></div>

        <div class="wanderly-search-box">
            <div class="wanderly-search-row">
                <input
                    type="search"
                    id="wanderlySearchInput"
                    placeholder="Search destinations..."
                    autocomplete="off"
                >
                <button type="button" id="closeWanderlySearch">×</button>
            </div>

            <div id="wanderlySearchResults"></div>
        </div>
    `;

    document.body.appendChild(modal);

    // SEARCH STYLES
    const styles = document.createElement("style");

    styles.textContent = `
        #wanderlySearch {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 999999;
        }

        #wanderlySearch.active {
            display: block;
        }

        .wanderly-overlay {
            position: absolute;
            inset: 0;
            background: rgba(0, 35, 38, 0.65);
        }

        .wanderly-search-box {
            position: absolute;
            top: 110px;
            right: 5%;
            width: 500px;
            max-width: 90%;
            background: #FAF9F1;
            padding: 15px;
            border-radius: 8px;
            box-shadow: 0 10px 35px rgba(0,0,0,.2);
        }

        .wanderly-search-row {
            display: flex;
            gap: 8px;
        }

        .wanderly-search-row input {
            flex: 1;
            min-width: 0;
            height: 45px;
            padding: 12px;
            border: 1px solid #ccc;
            border-radius: 5px;
            font-size: 14px;
        }

        #closeWanderlySearch {
            width: 42px;
            border: none;
            border-radius: 5px;
            background: #003638;
            color: white;
            font-size: 22px;
            cursor: pointer;
        }

        #wanderlySearchResults {
            max-height: 250px;
            overflow-y: auto;
        }

        .wanderly-result {
            display: block;
            padding: 12px;
            color: #07383A;
            text-decoration: none;
            border-bottom: 1px solid #ddd;
        }

        .wanderly-result:hover {
            background: #EAF5DC;
        }

        .wanderly-result strong {
            display: block;
            font-family: 'Playfair Display', serif;
        }

        .wanderly-result small {
            color: #666;
        }
    `;

    document.head.appendChild(styles);

    const input = document.getElementById("wanderlySearchInput");
    const results = document.getElementById("wanderlySearchResults");

    // OPEN SEARCH
    function openSearch() {
        modal.classList.add("active");
        input.value = "";
        results.innerHTML = "";
        input.focus();
    }

    // CLOSE SEARCH
    function closeSearch() {
        modal.classList.remove("active");
    }

    searchButtons.forEach(button => {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            openSearch();
        });
    });

    // SEARCH WHEN TYPING
    input.addEventListener("input", function () {
        const query = this.value.trim().toLowerCase();

        results.innerHTML = "";

        if (query.length === 0) return;

        const matches = destinations.filter(destination =>
            destination.name.toLowerCase().includes(query) ||
            destination.location.toLowerCase().includes(query)
        );

        if (matches.length === 0) {
            results.innerHTML = "<p>No destinations found.</p>";
            return;
        }

        matches.forEach(destination => {
            const link = document.createElement("a");

            link.className = "wanderly-result";
            link.href = "index.html#top-destinations";

            link.innerHTML = `
                <strong>${destination.name}</strong>
                <small>${destination.location}</small>
            `;

            results.appendChild(link);
        });
    });

    document.getElementById("closeWanderlySearch")
        .addEventListener("click", closeSearch);

    modal.querySelector(".wanderly-overlay")
        .addEventListener("click", closeSearch);

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeSearch();
    });

});