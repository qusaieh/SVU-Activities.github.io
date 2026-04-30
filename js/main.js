// عناصر الفلترة
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const dateFilter = document.getElementById("dateFilter");
const locationFilter = document.getElementById("locationFilter");
const eventCards = document.querySelectorAll(".event-card");

function filterEvents() {
    if (!eventCards.length) return;

    const searchText = searchInput ? searchInput.value.toLowerCase() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "";
    const selectedDate = dateFilter ? dateFilter.value : "";
    const selectedLocation = locationFilter ? locationFilter.value : "";

    eventCards.forEach(card => {
        const title = card.querySelector(".card-title").textContent.toLowerCase();
        const category = card.getAttribute("data-category");
        const location = card.getAttribute("data-location");
        const date = card.getAttribute("data-date");

        let visible = true;

        if (searchText && !title.includes(searchText)) visible = false;
        if (selectedCategory && category !== selectedCategory) visible = false;
        if (selectedLocation && location !== selectedLocation) visible = false;
        if (selectedDate && date !== selectedDate) visible = false;

        card.style.display = visible ? "block" : "none";
    });
}

if (searchInput) searchInput.addEventListener("input", filterEvents);
if (categoryFilter) categoryFilter.addEventListener("change", filterEvents);
if (dateFilter) dateFilter.addEventListener("change", filterEvents);
if (locationFilter) locationFilter.addEventListener("change", filterEvents);

// Dark Mode
const darkModeBtn = document.getElementById('darkModeBtn');
const htmlTag = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';
htmlTag.setAttribute('data-bs-theme', savedTheme);
if (darkModeBtn) darkModeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

if (darkModeBtn) {
    darkModeBtn.onclick = () => {
        const theme = htmlTag.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
        htmlTag.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
        darkModeBtn.textContent = theme === 'dark' ? '☀' : '🌙';
    };
}
