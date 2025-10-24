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
