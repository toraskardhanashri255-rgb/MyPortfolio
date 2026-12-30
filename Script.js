
// Welcome message
window.onload = function() {
    console.log("Welcome to My Portfolio Website!");
};

// Contact section message
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Portfolio section opened");
    });
});
