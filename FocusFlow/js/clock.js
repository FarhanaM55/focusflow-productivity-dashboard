function updateClock() {

    const now = new Date();

    // Time
    const time = now.toLocaleTimeString();

    document.getElementById("clock").textContent = time;

    // Date
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString(undefined, options);

    // Greeting
    const hour = now.getHours();

    let greeting = "";

    if (hour < 12) {

        greeting = "🌅 Good Morning!";

    } else if (hour < 18) {

        greeting = "☀️ Good Afternoon!";

    } else {

        greeting = "🌙 Good Evening!";

    }

    document.getElementById("greeting").textContent = greeting;

}

updateClock();

setInterval(updateClock, 1000);