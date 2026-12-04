
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        menuToggle.textContent =
            navMenu.classList.contains("open") ? "✕" : "☰";
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            menuToggle.textContent = "☰";
        });
    });
}

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

const videos = document.querySelectorAll(".video-frame video");

videos.forEach(video => {
    video.addEventListener("play", () => {
        videos.forEach(other => {
            if (other !== video) other.pause();
        });
    });
});
