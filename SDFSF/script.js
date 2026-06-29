// Elements
const clockTime = document.getElementById("clock-time");

// Start Clock update loop
function startClock() {
    function updateClock() {
        const now = new Date();
        
        // Format time as HH:MM:SS
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        clockTime.textContent = `${hours}:${minutes}:${seconds}`;
    }
    
    updateClock();
    setInterval(updateClock, 1000);
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
    startClock();
    
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then((reg) => console.log('Service Worker registered successfully.', reg.scope))
                .catch((err) => console.error('Service Worker registration failed:', err));
        });
    }
});
