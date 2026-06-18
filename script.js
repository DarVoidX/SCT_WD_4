const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const progressBar = document.getElementById("progressBar");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.length - completed;

    pendingCount.innerText = pending;
    completedCount.innerText = completed;

    const progress =
        tasks.length === 0
            ? 0
            : (completed / tasks.length) * 100;

    progressBar.style.width = progress + "%";
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.classList.add("task");

        li.innerHTML = `
        <div class="task-top">
            <span class="task-text ${task.completed ? "completed" : ""}">
                ${task.text}
            </span>
        </div>

        <div class="task-info">
            Date: ${task.date || "Not Set"} |
            Time: ${task.time || "Not Set"}
        </div>

        <div class="buttons">

            <button class="complete-btn">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button class="edit-btn">
                Edit
            </button>

            <button class="delete-btn">
                Delete
            </button>

        </div>
        `;

        const completeBtn =
            li.querySelector(".complete-btn");

        const editBtn =
            li.querySelector(".edit-btn");

        const deleteBtn =
            li.querySelector(".delete-btn");

        completeBtn.addEventListener("click", () => {

            tasks[index].completed =
                !tasks[index].completed;

            saveTasks();
            renderTasks();

        });

        editBtn.addEventListener("click", () => {

            const newTask =
                prompt("Edit Task", task.text);

            if (newTask) {

                tasks[index].text = newTask;

                saveTasks();
                renderTasks();

            }

        });

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();
            renderTasks();

        });

        taskList.appendChild(li);

    });

    updateStats();

}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.push({

        text: text,
        date: taskDate.value,
        time: taskTime.value,
        completed: false

    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";

    renderTasks();

});

renderTasks();