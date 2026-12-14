const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Открыть меню" : "Закрыть меню");
    mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
    });
});

document.querySelectorAll(".category-button").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelector(".category-button.is-active").classList.remove("is-active");
        button.classList.add("is-active");
        const filter = button.dataset.filter;

        document.querySelectorAll(".product-card").forEach((card) => {
            const matches = filter === "all" || card.dataset.category.split(" ").includes(filter);
            card.classList.toggle("is-hidden", !matches);
        });
    });
});

