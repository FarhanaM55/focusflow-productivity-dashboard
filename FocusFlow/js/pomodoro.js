const WORK_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

let timeLeft = WORK_TIME;
let isRunning = false;
let isBreak = false;
let timer;

let completedSessions =
    Number(localStorage.getItem("sessions")) || 0;

document.getElementById("sessionCount").textContent =
    completedSessions;

function updatePomodoro() {

    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");

    document.getElementById("pomodoroTime").textContent =
        `${minutes}:${seconds}`;

    const total = isBreak ? BREAK_TIME : WORK_TIME;

    document.getElementById("progressBar").style.width =
        ((total - timeLeft) / total) * 100 + "%";

}

function startPomodoro() {

    if (isRunning) return;

    isRunning = true;

    timer = setInterval(() => {

        timeLeft--;

        updatePomodoro();

        if (timeLeft <= 0) {

            clearInterval(timer);

            isRunning = false;

            if (!isBreak) {

                completedSessions++;

                localStorage.setItem("sessions", completedSessions);
if (typeof updateStatistics === "function") {
    updateStatistics();
}
                document.getElementById("sessionCount").textContent =
                    completedSessions;

                isBreak = true;

                timeLeft = BREAK_TIME;

                document.getElementById("pomodoroStatus").textContent =
                    "Break Time ☕";

            } else {

                isBreak = false;

                timeLeft = WORK_TIME;

                document.getElementById("pomodoroStatus").textContent =
                    "Work Session";

            }

            updatePomodoro();

        }

    }, 1000);

}

function pausePomodoro() {

    clearInterval(timer);

    isRunning = false;

}

function resetPomodoro() {

    clearInterval(timer);

    isRunning = false;

    isBreak = false;

    timeLeft = WORK_TIME;

    document.getElementById("pomodoroStatus").textContent =
        "Work Session";

    updatePomodoro();

}

document.getElementById("startPomodoro")
.addEventListener("click", startPomodoro);

document.getElementById("pausePomodoro")
.addEventListener("click", pausePomodoro);

document.getElementById("resetPomodoro")
.addEventListener("click", resetPomodoro);

updatePomodoro();