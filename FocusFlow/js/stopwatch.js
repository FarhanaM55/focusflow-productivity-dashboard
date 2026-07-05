let stopwatchInterval;
let elapsedSeconds = 0;
let stopwatchRunning = false;

const stopwatchDisplay = document.getElementById("stopwatchDisplay");

function updateStopwatch() {

    const hours = String(Math.floor(elapsedSeconds / 3600)).padStart(2, "0");

    const minutes = String(Math.floor((elapsedSeconds % 3600) / 60)).padStart(2, "0");

    const seconds = String(elapsedSeconds % 60).padStart(2, "0");

    stopwatchDisplay.textContent =
        `${hours}:${minutes}:${seconds}`;

}

function startStopwatch() {

    if (stopwatchRunning) return;

    stopwatchRunning = true;

    stopwatchInterval = setInterval(() => {

        elapsedSeconds++;

        updateStopwatch();

    }, 1000);

}

function pauseStopwatch() {

    clearInterval(stopwatchInterval);

    stopwatchRunning = false;

}

function resetStopwatch() {

    clearInterval(stopwatchInterval);

    stopwatchRunning = false;

    elapsedSeconds = 0;

    updateStopwatch();

}

document
.getElementById("startStopwatch")
.addEventListener("click", startStopwatch);

document
.getElementById("pauseStopwatch")
.addEventListener("click", pauseStopwatch);

document
.getElementById("resetStopwatch")
.addEventListener("click", resetStopwatch);

updateStopwatch();