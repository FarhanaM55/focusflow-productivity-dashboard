const goalInput = document.getElementById("goalInput");
const addGoalBtn = document.getElementById("addGoalBtn");
const goalList = document.getElementById("goalList");

let goals = JSON.parse(localStorage.getItem("goals")) || [];

function saveGoals() {
    localStorage.setItem("goals", JSON.stringify(goals));
}

function updateGoalProgress() {

    const completed = goals.filter(goal => goal.completed).length;
    const total = goals.length;

    document.getElementById("goalCompleted").textContent = completed;
    document.getElementById("goalTotal").textContent = total;

    const percentage = total === 0 ? 0 : (completed / total) * 100;

    document.getElementById("goalProgressBar").style.width =
        percentage + "%";

}

function renderGoals() {

    goalList.innerHTML = "";

    goals.forEach((goal, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${goal.completed ? "completed" : ""}">
                ${goal.text}
            </span>

            <div>

                <button class="goalComplete">
                    ✔
                </button>

                <button class="goalDelete">
                    ✖
                </button>

            </div>
        `;

        li.querySelector(".goalComplete").onclick = () => {

            goals[index].completed = !goals[index].completed;

            saveGoals();

            renderGoals();

        };

        li.querySelector(".goalDelete").onclick = () => {

            goals.splice(index, 1);

            saveGoals();

            renderGoals();

        };

        goalList.appendChild(li);

    });

    updateGoalProgress();

}

addGoalBtn.onclick = () => {

    const text = goalInput.value.trim();

    if (text === "") return;

    goals.push({

        text,
        completed: false

    });

    goalInput.value = "";

    saveGoals();

    renderGoals();

};

renderGoals();

updateGoalProgress();

if (typeof updateStatistics === "function") {
    updateStatistics();
}