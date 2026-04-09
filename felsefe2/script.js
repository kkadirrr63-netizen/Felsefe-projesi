// Debug script - Minimal functionality
console.log("Felsefe Portal Debug Script Loaded");

// Basic navigation
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM Loaded");
    
    // Hide loading screen after page loads
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.display = 'none';
            console.log("Loading screen hidden");
        }, 1000);
    }
    
    // Test basic functionality
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            console.log("Menu toggled");
        });
    }
    
    console.log("Debug script initialized successfully");
});
