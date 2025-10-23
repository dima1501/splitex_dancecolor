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
