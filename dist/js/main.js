gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
    // --- ABOUT ---
    const about = document.querySelector(".about");
    const slider = about?.querySelector(".js-about__slider");
    const slides = gsap.utils.toArray(".about__slide");
    const sliderWrap = gsap.utils.toArray(".about__slider-wrap");

    if (about && slider && slides.length && sliderWrap.length) {
        const totalWidth = slides.reduce((acc, slide) => acc + slide.offsetWidth, 0);
        const maxShift = totalWidth - sliderWrap[0].offsetWidth;

        gsap.to(slider, {
            x: () => `-${maxShift + 600}px`,
            ease: "none",
            scrollTrigger: {
                trigger: about,
                start: "bottom bottom",
                end: () => `+=${maxShift + 600}`,
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true,
            },
        });
    }

    // --- DECISIONS ---
    const decisions = document.querySelector(".decisions");
    const inner = decisions?.querySelector(".decisions__inner");
    const pic = decisions?.querySelector(".decisions__pic");

    if (decisions && inner && pic) {
        const servTl = gsap.timeline({
            scrollTrigger: {
                trigger: decisions,
                start: "top top",
                end: "+=4000",
                scrub: 1,
                pin: true,
                markers: true, // выключи после отладки
                invalidateOnRefresh: true // пересчёт при ресайзе
            },
        });

        servTl
            .fromTo(
                pic,
                {
                    clipPath: "inset(0 0 0 0 round 0px)",
                    width: "100vw",
                    x: 0,
                },
                {
                    clipPath: "inset(calc(60px * 1) 0 calc(60px * 1) 0 round 5px)",
                    width: "50%",
                    x: () => {
                        // получаем позицию картинки и контейнера относительно окна
                        const innerRect = inner.getBoundingClientRect();
                        const picRect = pic.getBoundingClientRect();

                        // разница между их левыми краями
                        const delta = innerRect.left - picRect.left;

                        return `${delta}px`; // сдвигаем на нужное расстояние
                    },
                    duration: 1,
                    ease: "none",
                }
            )
            .from(".decisions__title", {
                y: "100vh",
                duration: 1,
            })
            .from(
                ".decisions__list",
                {
                    y: "100vh",
                    duration: 1,
                    ease: "none",
                },
                "<"
            )
            .to(".decisions__list", {
                yPercent: -100,
                y: "100vh",
                duration: 1,
                ease: "none",
            });

        const structTl = gsap.timeline({
            scrollTrigger: {
                trigger: 'decisions__pic',
                start: 'top top',
                endTrigger: '.next',
                end: 'bottom bottom',
                scrub: true,
                pin: true,
                // markers: true,
            },
        });
    }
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

// gsap.registerPlugin(ScrollTrigger);

// document.addEventListener("DOMContentLoaded", () => {
//     const section = document.querySelector(".decisions");
//     const pic = section.querySelector(".decisions__pic");
//     const content = section.querySelector(".decisions__content");

//     if (!section || !pic || !content) return;

//     const tl = gsap.timeline({
//         scrollTrigger: {
//             trigger: section,
//             start: "top top",
//             end: "+=200%", // можно подрегулировать длину анимации
//             scrub: 1,
//             pin: true,
//             anticipatePin: 1
//         }
//     });

//     // 1️⃣ — Картинка сжимается и обрезается
//     tl.to(pic, {
//         clipPath: "inset(104px 60px 104px 60px)", // Обрезаем справа
//         width: "40vw",                    // Уменьшаем ширину (было 100%)
//         ease: "none"
//     });

//     // 2️⃣ — Контент появляется после завершения трансформации картинки
//     tl.fromTo(content,
//         { opacity: 0, y: 100 },
//         { opacity: 1, y: 0, ease: "power1.out" }
//     );
// });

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
