/* HAERVIU ENGINE — menu */
document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu");
    const navLinks = document.querySelector(".nav-links");
    if (!menuButton || !navLinks) return;

    const close = () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    };

    menuButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const isOpen = navLinks.classList.toggle("open");
        menuButton.textContent = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    document.addEventListener("click", (event) => {
        if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) close();
    });
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

    let here = location.pathname.split("/").pop() || "index.html";
    if (here.startsWith("h707")) here = "h707.html";
    navLinks.querySelectorAll("a").forEach((a) => {
        if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page");
    });
});

/* H707 pages — show a placeholder while a screenshot is missing */
document.querySelectorAll(".shot img").forEach((img) => {
    const miss = () => img.closest(".shot").classList.add("missing");
    if (img.complete && img.naturalWidth === 0) miss();
    else img.addEventListener("error", miss);
});
