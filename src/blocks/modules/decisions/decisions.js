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
