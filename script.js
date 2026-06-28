const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render Tasks
function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div>
                <button class="edit-btn" data-id="${task.id}">
                    Edit
                </button>

                <button class="toggle-btn" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="delete-btn" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

// Add Task
addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

// Enter Key Support
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addBtn.click();
    }
});

// Event Delegation
taskList.addEventListener("click", (e) => {

    const id = Number(e.target.dataset.id);

    // Delete
    if (e.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        renderTasks();
    }

    // Toggle Complete
    if (e.target.classList.contains("toggle-btn")) {

        tasks = tasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        );

        saveTasks();
        renderTasks();
    }

    // Edit
    if (e.target.classList.contains("edit-btn")) {

        const task = tasks.find(task => task.id === id);

        const updatedText = prompt("Edit Task:", task.text);

        if (updatedText !== null && updatedText.trim() !== "") {

            task.text = updatedText.trim();

            saveTasks();
            renderTasks();
        }
    }
});

// Filter Buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        renderTasks();
    });
});

// Initial Render
renderTasks();