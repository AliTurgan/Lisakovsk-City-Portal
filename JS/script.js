const themeSwitcher = document.getElementById("themeSwither");

themeSwitcher.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    themeSwitcher.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

document.addEventListener("DOMContentLoaded", () => {
    const mainImg = document.getElementById("mainGalleryImg");
    const mainVid = document.getElementById("mainGalleryVideo")
    const caption = document.getElementById("galleryCaptionText");
    const counter = document.getElementById("galleryCounter");
    const thumbs = document.querySelectorAll(".thumb-item");
    const prevBtn = document.getElementById("prevPhoto");
    const nextBtn = document.getElementById("nextPhoto");

    if (!mainImg || thumbs.length === 0) return;

    let current = 0;

    function showPhoto(index) {
        if (index < 0) index = thumbs.length - 1;
        if (index >= thumbs.length) index = 0;
        current = index;

        const img = thumbs[current].querySelector("img");
        const videoSrc = thumbs[current].dataset.video;
        mainImg.src = img.src;
        mainImg.alt = img.alt;

        caption.textContent = img.alt;
        counter.textContent = `${current + 1} / ${thumbs.length}`;

        if (videoSrc) {
            mainImg.style.display = "none";
            if (mainVid) {
                mainVid.style.display = "block";
                mainVid.poster = img.src;
                if (mainVid.getAttribute("src") !== videoSrc) {
                    mainVid.src = videoSrc;
                }
                mainVid.play().catch(() => {});
            }
        } else {
            if (mainVid) {
                mainVid.pause();
                mainVid.style.display = "none";
            }
            mainImg.style.display = "block";
            mainImg.src = img.src;
            mainImg.alt = img.alt;
        }

        thumbs.forEach(item => item.classList.remove("active"));
        thumb.classList.add("active");

        thumb.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }

    thumbs.forEach((thumb, i) => {
        thumb.addEventListener("click", () => showPhoto(i));
    });

    prevBtn.addEventListener("click", () => showPhoto(current - 1));
    nextBtn.addEventListener("click", () => showPhoto(current + 1));

    showPhoto(0);
});