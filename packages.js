const searchInput = document.getElementById("packageSearch");
const searchButton = document.getElementById("searchButton");
const filterButtons = document.querySelectorAll(".filter-btn");
const packageCards = document.querySelectorAll(".package-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterPackages() {

    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    packageCards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const location = card.querySelector(".package-location").textContent.toLowerCase();
        const categories = card.dataset.category.split(" ");

        const matchesSearch =
            title.includes(searchText) ||
            location.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            categories.includes(selectedCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display = visibleCount === 0 ? "block" : "none";
}


// CATEGORY FILTERS

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.filter;

        filterPackages();

    });

});


// SEARCH BUTTON

searchButton.addEventListener("click", filterPackages);


// SEARCH WHILE TYPING

searchInput.addEventListener("input", filterPackages);


// SEARCH WITH ENTER KEY

searchInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        filterPackages();
    }

});