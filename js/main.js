const btn = document.querySelector(".hamburger-button");
const nav = document.querySelector(".sp-nav");
const links = document.querySelectorAll(".sp-nav a");

btn.addEventListener("click", function () {
    btn.classList.toggle("is-open");
    nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open");
});

links.forEach(function (link) {
    link.addEventListener("click", function () {
        btn.classList.remove("is-open");
        nav.classList.remove("is-open");
        document.body.classList.remove("menu-open");
    });
});