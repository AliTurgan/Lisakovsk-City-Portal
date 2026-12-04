const themeSwitcher = document.getElementById("themeSwither");

themeSwitcher.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    themeSwitcher.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
