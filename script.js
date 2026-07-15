const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const storedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (storedTheme) {
  body.setAttribute("data-theme", storedTheme);
} else if (prefersDark) {
  body.setAttribute("data-theme", "dark");
}

const updateThemeToggle = () => {
  const theme = body.getAttribute("data-theme") === "dark" ? "dark" : "light";
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
};

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const currentTheme =
    body.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";
  body.setAttribute("data-theme", nextTheme);
  localStorage.setItem("portfolio-theme", nextTheme);
  updateThemeToggle();
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      const matches = filter === "all" || category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMessage.textContent =
      "Please complete all fields before sending your message.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  formMessage.textContent = "Thanks! Your message has been prepared to send.";
  form.reset();
});
