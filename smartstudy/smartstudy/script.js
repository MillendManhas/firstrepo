
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("progress").innerText = percentage + "%";
}

function displayTasks() {
    taskList.innerHTML = "";

    let search = searchInput.value.toLowerCase();
    let filter = filterTasks.value;

    let filteredTasks = tasks
        .map((task, index) => ({ task, index }))
        .filter(item => {
            let matchesSearch = item.task.name
                .toLowerCase().includes(search);

            let matchesFilter =
                filter === "all" ||
                (filter === "pending" && !item.task.completed) ||
                (filter === "completed" && item.task.completed);

            return matchesSearch && matchesFilter;
        });

    if (filteredTasks.length === 0) {
        let message = document.createElement("li");
        message.textContent = "No tasks found.";
        taskList.appendChild(message);
    }

    filteredTasks.forEach(item => {
        let task = item.task;
        let index = item.index;

        let li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        let info = document.createElement("span");
        info.textContent = task.name + " | " +
            (task.date || "No deadline");

        let actions = document.createElement("div");
        actions.className = "task-actions";

        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.onclick = function() {
            let newName = prompt("Edit task:", task.name);

            if (newName !== null && newName.trim() !== "") {
                tasks[index].name = newName.trim();
                saveTasks();
                displayTasks();
            }
        };

        let completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";
        completeBtn.className = "complete-btn";

        completeBtn.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        actions.append(editBtn, completeBtn, deleteBtn);
        li.append(info, actions);
        taskList.appendChild(li);
    });

    updateStats();
}

document.getElementById("addBtn").addEventListener("click", function() {
    let name = taskInput.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: name,
        date: taskDate.value,
        completed: false
    });

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    displayTasks();
});

searchInput.addEventListener("input", displayTasks);
filterTasks.addEventListener("change", displayTasks);

displayTasks();
function editTask(index) {
    let newTask = prompt("Enter updated task:");

    if (newTask === null || newTask.trim() === "") {
        return;
    }

    tasks[index].text = newTask;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}
