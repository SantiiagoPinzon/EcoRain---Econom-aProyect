// Año en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menú móvil
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
burger?.addEventListener("click", () => {
  const open = menu.classList.toggle("show");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});

// Scroll suave + estado activo en menú
document.querySelectorAll('.menu a[href^="#"]').forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    menu.classList.remove("show");
    const id = a.getAttribute("href");
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// “Scrollspy” simple
const links = [...document.querySelectorAll(".menu a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
const observe = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const i = sections.indexOf(entry.target);
    if (i >= 0 && entry.isIntersecting) {
      links.forEach(l => l.classList.remove("active"));
      links[i].classList.add("active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });

sections.forEach(s => s && observe.observe(s));

