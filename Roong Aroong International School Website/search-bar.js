
const searchForm = document.getElementById("site-search");
const searchInput = document.getElementById("search-input");

const pages = [
    {
        name: "Home",
        keywords: ["home", "homepage", "school", "roong aroon"],
        url: "Website.html"
    },
    {
        name: "Campus Life",
        keywords: ["campus life", "campus", "activities", "student life", "clubs", "sports", "arts", "music", "khon", "field studies"],
        url: "Campus-life.html"
    },
    {
        name: "Courses",
        keywords: ["courses", "course", "academics", "academic", "myp", "dp", "cp", "curriculum", "programme"],
        url: "Academics.html"
    },
    {
        name: "Admissions",
        keywords: ["admissions", "admission", "apply", "application", "enrolment", "enrollment", "fees", "visit", "open house"],
        url: "Admissions.html"
    },
    {
        name: "Contact",
        keywords: ["contact", "email", "telephone", "phone", "address", "location", "directions"],
        url: "contact_us.html"
    },
    {
        name: "Khon",
        keywords: ["Khon", "Khon Performance", "Performance", "Khon Dance", "Dance"],
        url: "Khon.html"

    },
    {
        name: "Field Studies",
        keywords: ["Field Studies","Field Study", "Field", "Studies"],
        url: "Field-Study.html"

    }
];

if (searchForm && searchInput) {
    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const query = searchInput.value.trim().toLowerCase();

        if (!query) return;

        const result = pages.find(page =>
            page.name.toLowerCase() === query ||
            page.keywords.includes(query)
        );

        if (result) {
            window.location.href = result.url;
        } else {
            alert("Sorry, no matching page was found. Please try another search.");
        }
    });
}
