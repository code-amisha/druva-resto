const nav = document.querySelector("#nav");
const toggle = document.querySelector(".toggle");
function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
}
toggle.addEventListener("click", () =>
  setMenu(!nav.classList.contains("open")),
);
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") setMenu(false);
});

// Menu category tabs
const tabs = document.querySelectorAll(".tabs button");
function filterMenu(category) {
  document
    .querySelectorAll(".card")
    .forEach((card) => (card.hidden = card.dataset.cat !== category));
  tabs.forEach((t) =>
    t.setAttribute("aria-pressed", t.dataset.filter === category),
  );
}
tabs.forEach((t) =>
  t.addEventListener("click", () => filterMenu(t.dataset.filter)),
);
filterMenu("starters");

// Scroll animation
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver((entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        observer.unobserve(e.target);
      }
    }),
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// Booking form (demo only)
const form = document.querySelector("#booking");
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
form.date.min = today.toISOString().slice(0, 10);
form.addEventListener("submit", (e) => {
  e.preventDefault();
  document.querySelector("#msg").textContent =
    `Thanks ${form.elements.name.value}! This is only for demo so no booking has been sent.`;
});
