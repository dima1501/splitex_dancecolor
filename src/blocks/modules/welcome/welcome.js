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
