
async function loadComponent(selector, file) {
    const placeholder = document.querySelector(selector);

    if (!placeholder) {
        return;
    }

    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error("Failed to load " + file);
        }

        const html = await response.text();
        placeholder.innerHTML = html;

    } catch (error) {
        console.error("Component loading error:", error);
    }
}

document.addEventListener("DOMContentLoaded", async function () {
    await Promise.all([
        loadComponent("#header-placeholder", "components/header.html"),
        loadComponent("#footer-placeholder", "components/footer.html")
    ]);

    // Apply the saved language after both components are loaded
    if (typeof setLanguage === "function") {
        const savedLanguage =
            localStorage.getItem("ly suf-language") || "en";

        setLanguage(savedLanguage);
    }
});
