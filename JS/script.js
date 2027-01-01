
// Selecting HTML Elements
const orderButton = document.querySelector("main button");
const navLinks = document.querySelectorAll("header ul li a");
const backgroundVideo = document.querySelector(".bg-video");

// Order Now Button Functionality
orderButton.addEventListener("click", function () {
    alert("Welcome to Zomato! Your delicious food journey starts here.");
});

// Navigation Links
navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
        // Prevent empty links from refreshing the page
        if (link.getAttribute("href") === "") {
            event.preventDefault();
            alert("This feature is coming soon!");
        }
    });
});

// Background Video Playback
if (backgroundVideo) {
    backgroundVideo.play().catch(function () {
        console.log("Background video autoplay was prevented.");
    });
}
