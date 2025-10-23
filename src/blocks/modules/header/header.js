document.addEventListener("DOMContentLoaded", function () {
    const header = document.querySelector(".header");
    const hadTransparentClass = header.classList.contains("transparent");

    // Скролл: убираем/добавляем класс transparent
    window.addEventListener("scroll", () => {
        if (window.scrollY > 100) {
            header.classList.remove("transparent");
        } else if (hadTransparentClass) {
            header.classList.add("transparent");
        }
    });

    // Открытие большого меню
    document.querySelectorAll(".js-big-menu-opener").forEach(opener => {
        opener.addEventListener("click", () => {
            opener.classList.toggle("open");
            document.querySelector(".js-big-menu").classList.toggle("open");
            document.querySelector(".header").classList.toggle("open");
        });
    });

    // Открытие поиска
    document.querySelectorAll(".js-header-search__opener").forEach(opener => {
        opener.addEventListener("click", () => {
            document.querySelector(".js-header-search__form").classList.toggle("open");
        });
    });

    // Закрытие поиска
    document.querySelectorAll(".js-header-search__cross").forEach(cross => {
        cross.addEventListener("click", () => {
            document.querySelector(".js-header-search__form").classList.remove("open");
        });
    });

    // Открытие блоков футера
    document.querySelectorAll(".js-footer-menu__title").forEach(title => {
        title.addEventListener("click", () => {
            const parent = title.closest(".footer-menu");
            if (parent) parent.classList.toggle("open");
        });
    });

    // Открытие блоков большого меню
    document.querySelectorAll(".js-big-menu__title").forEach(title => {
        title.addEventListener("click", () => {
            const parent = title.closest(".big-menu__block");
            if (parent) parent.classList.toggle("open");
        });
    });

    // Переключение языка
    document.querySelectorAll(".js-lang__active").forEach(langActive => {
        langActive.addEventListener("click", () => {
            const parent = langActive.closest(".lang");
            if (parent) parent.classList.toggle("open");
        });
    });
});