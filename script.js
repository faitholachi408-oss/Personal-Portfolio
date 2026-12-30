// Display a welcome message when the page loads
window.addEventListener("load", function () {
    console.log("Welcome to my portfolio!");
});

// Show a message when the contact section is clicked
const contactSection = document.getElementById("contact");

contactSection.addEventListener("click", function () {
    console.log("You visited the contact section!");
});

// Display the current year automatically
document.getElementById("year").textContent = new Date().getFullYear();
// Back to Top button
const backToTopButton = document.getElementById("backToTop");

backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});