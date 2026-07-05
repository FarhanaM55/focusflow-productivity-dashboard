function updateStatistics() {

    // Tasks
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    document.getElementById("statTasks").textContent =
        tasks.length;

    // Goals
    const goals = JSON.parse(localStorage.getItem("goals")) || [];

    document.getElementById("statGoals").textContent =
        goals.length;

    // Pomodoro Sessions
    const sessions =
        Number(localStorage.getItem("sessions")) || 0;

    document.getElementById("statSessions").textContent =
        sessions;

}

// Run once when page loads
updateStatistics();