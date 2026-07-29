// Dark-mode toggle — a small piece of JS so you have a third file type to
// stage and commit on its own.
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    toggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
});
