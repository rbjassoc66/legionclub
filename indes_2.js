/// Countdown Timer
function startCountdown() {
    const launchDate = new Date("2025-12-31T23:59:59").getTime(); // Set your launch date
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = launchDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").textContent = days.toString().padStart(2, "0");
        document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
        document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
        document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("timer").innerHTML = "<h3>We're Live!</h3>";
        }
    }, 1000);
}

// Start the countdown
startCountdown();