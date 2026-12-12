// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeToggle.textContent = "☀️ Light Mode";
        } else {
            themeToggle.textContent = "🌙 Dark Mode";
        }

    });
}


// LIVE API DATA
const postsContainer = document.getElementById("postsContainer");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");

let allPosts = [];

async function fetchPosts() {

    loader.classList.remove("d-none");
    errorMessage.classList.add("d-none");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("API Error");
        }

        const data = await response.json();

        allPosts = data.slice(0, 8);

        displayPosts(allPosts);

    } catch (error) {

        errorMessage.classList.remove("d-none");

    } finally {

        loader.classList.add("d-none");

    }
}


function displayPosts(posts) {

    postsContainer.innerHTML = "";

    if (posts.length === 0) {
        postsContainer.innerHTML =
            '<p class="text-center">No posts found.</p>';
        return;
    }

    posts.forEach(post => {

        const col = document.createElement("div");

        col.className = "col-12 col-md-6 col-lg-3";

        const card = document.createElement("div");
        card.className = "card post-card p-3";

        const badge = document.createElement("span");
        badge.className = "badge bg-primary mb-2";
        badge.textContent = "Post " + post.id;

        const title = document.createElement("h5");
        title.className = "card-title";
        title.textContent = post.title;

        const body = document.createElement("p");
        body.className = "card-text";
        body.textContent = post.body;

        const content = document.createElement("div");
        content.className = "card-body";

        content.append(badge, title, body);
        card.appendChild(content);
        col.appendChild(card);
        postsContainer.appendChild(col);

    });

}


// SEARCH
if (searchInput) {

    searchInput.addEventListener("input", function () {

        const value = this.value.toLowerCase();

        const filtered = allPosts.filter(post =>
            post.title.toLowerCase().includes(value) ||
            post.body.toLowerCase().includes(value)
        );

        displayPosts(filtered);

    });

}


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9]{10}$/;

        if (!name || !email || !phone || !subject || !message) {
            alert("Please fill in all fields.");
            return;
        }

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email.");
            return;
        }

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        document.getElementById("successAlert")
            .classList.remove("d-none");

        contactForm.reset();

    });

}


// LOAD API ONLY ON LIVE DATA PAGE
if (postsContainer) {
    fetchPosts();
}