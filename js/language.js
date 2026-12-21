
function setLanguage(language) {
    const elements = document.querySelectorAll("[data-en][data-zh]");

    elements.forEach(function (element) {
        element.textContent = element.getAttribute("data-" + language);
    });

    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";

    localStorage.setItem("ly suf-language", language);
}

document.addEventListener("DOMContentLoaded", function () {
    const savedLanguage = localStorage.getItem("ly suf-language") || "en";
    setLanguage(savedLanguage);
});
