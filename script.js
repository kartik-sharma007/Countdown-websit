let countdownInterval;
let targetDate = null;

function updateCountdown() {
    if (!targetDate) return;
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        document.getElementById("countdown").innerHTML = "Time Up!";
        clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        days + "d " + hours + "h " + minutes + "m " + seconds + "s ";
}

function setCountdown() {
    let date = document.getElementById("date-input").value;
    const time = document.getElementById("time-input").value;
    // Agar date nahi di gayi hai to aaj ki date le lo
    if (!date) {
        const today = new Date();
        // yyyy-mm-dd format
        date = today.toISOString().slice(0, 10);
    }
    if (!time) return;

    // Combine date and time into a single string
    const dateTimeString = date + "T" + time;
    targetDate = new Date(dateTimeString).getTime();

    clearInterval(countdownInterval);
    updateCountdown();
    countdownInterval = setInterval(updateCountdown, 1000);
}

// Enter key par bhi countdown start ho
document.getElementById("date-input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        setCountdown();
    }
});
document.getElementById("time-input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        setCountdown();
    }
});

// Page load par date input me current date set karo
window.addEventListener("DOMContentLoaded", function() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    document.getElementById("date-input").value = `${yyyy}-${mm}-${dd}`;
});