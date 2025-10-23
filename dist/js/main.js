document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    const about = document.querySelector(".about");
    const slider = document.querySelector(".js-about__slider");
    const slides = gsap.utils.toArray(".about__slide");
    const sliderWrap = gsap.utils.toArray(".about__slider-wrap");
console.log(sliderWrap)
    // Общая ширина всех слайдов
    const totalWidth = slides.reduce((acc, slide) => acc + slide.offsetWidth, 0);
console.log(totalWidth)
    // Вычисляем, на сколько нужно сдвинуть слайдер
    const maxShift = totalWidth - sliderWrap[0].offsetWidth; // динамически, без жестких чисел
console.log(maxShift)
    gsap.to(slider, {
        x: () => `-${maxShift + 600}px`, // сдвигаем влево до конца
        ease: "none",
        scrollTrigger: {
            trigger: about,
            start: "bottom bottom",      // блок фиксируется в верхней части экрана
            end: () => `+=${maxShift + 600}`, // длина скролла = смещение слайдера
            scrub: 1,
            pin: true,
            markers: true,
            invalidateOnRefresh: true // пересчёт ширин при ресайзе
        }
    });
});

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
document.addEventListener("DOMContentLoaded", () => {
    const playButton = document.querySelector(".js-main-banner__play");
    const video = document.querySelector(".main-banner__video");

    if (playButton && video) {
        const isMobile = window.innerWidth < 600;

        if (isMobile) {
            video.pause();

            playButton.addEventListener("click", () => {
                playButton.classList.toggle("playes");

                if (video.paused) {
                    video.play();
                } else {
                    video.pause();
                }
            });
        } else {
            video.play();
        }
    }
});

