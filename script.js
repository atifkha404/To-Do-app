const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");

const STORAGE_KEY = "todo-tasks";

/* =====================
   LOAD TASKS ON START
===================== */
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

renderTasks();

/* =====================
   ADD TASK
===================== */
addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") return;

  const task = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  taskInput.value = "";
}

/* =====================
   RENDER TASKS
===================== */
function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  tasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = `task-item ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("div");
    checkbox.className = `task-checkbox ${
      task.completed ? "checked" : ""
    }`;

    checkbox.addEventListener("click", () => {
      toggleTask(task.id);
    });

    const taskText = document.createElement("div");
    taskText.className = "task-text";
    taskText.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "🗑️";

    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });

    taskItem.appendChild(checkbox);
    taskItem.appendChild(taskText);
    taskItem.appendChild(deleteBtn);

    taskList.appendChild(taskItem);
  });
}

/* =====================
   TOGGLE TASK
===================== */
function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  saveTasks();
  renderTasks();
}

/* =====================
   DELETE TASK
===================== */
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

/* =====================
   SAVE TO STORAGE
===================== */
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
