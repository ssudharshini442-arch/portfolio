
// Welcome message
console.log("Welcome to Sudharshini's Portfolio!");

// Navigation active links
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#38bdf8";

    });
});
