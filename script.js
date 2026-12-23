// Display a welcome message when the page loads
document.addEventListener("DOMContentLoaded", function () {
    console.log("Welcome to Nexa Analytical Sciences!");
});

// Handle contact button interaction
const contactButton = document.querySelector(".button");

if (contactButton) {
    contactButton.addEventListener("click", function () {
        console.log("Visitor is navigating to the contact section.");
    });
}
