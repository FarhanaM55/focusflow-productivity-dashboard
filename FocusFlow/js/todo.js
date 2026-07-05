const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateSummary() {

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;

}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div>

                <button class="completeBtn">
                    ✔
                </button>

                <button class="deleteBtn">
                    ✖
                </button>

            </div>
        `;

        li.querySelector(".completeBtn").onclick = () => {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();

            renderTasks();

        };

        li.querySelector(".deleteBtn").onclick = () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

        };

        taskList.appendChild(li);

    });

    updateSummary();

}

addTaskBtn.onclick = () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({

        text,
        completed: false

    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

};

renderTasks();
updateSummary();

if (typeof updateStatistics === "function") {
    updateStatistics();
}