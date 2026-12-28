// CNN Clone JavaScript

// Mobile Menu
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("active");
});

// Search News
const searchInput = document.getElementById("searchInput");
const newsCards = document.querySelectorAll(".news-card");

searchInput.addEventListener("input", function () {
    const searchValue = searchInput.value.toLowerCase();

    newsCards.forEach(function (card) {
        const title = card.querySelector("h2").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        if (
            title.includes(searchValue) ||
            description.includes(searchValue)
        ) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

// Category Filter
const categoryLinks = document.querySelectorAll(".navbar a");

categoryLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const category = link.dataset.category;

        newsCards.forEach(function (card) {
            if (
                category === "Home" ||
                card.dataset.category === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

        searchInput.value = "";
        navbar.classList.remove("active");
    });
});

// News Popup
const modal = document.getElementById("newsModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

const readButtons = document.querySelectorAll(".readBtn");

readButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".news-card");

        modalTitle.textContent =
            card.querySelector("h2").textContent;

        modalText.textContent =
            card.querySelector("p").textContent;

        modal.style.display = "flex";
    });
});

// Close Popup
closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

// Close Popup on Outside Click
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

// Close Popup with Escape Key
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        modal.style.display = "none";
    }
});

console.log("CNN Clone Website Loaded Successfully!");