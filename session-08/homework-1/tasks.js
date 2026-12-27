let tasks = [
  { id: 1, text: "Master addEventListener callback functions", completed: true },
  { id: 2, text: "Build the unidirectional State -> Render loop", completed: false },
  { id: 3, text: "Implement event delegation on parent containers", completed: false },
];

let currentFilter = "all";

const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const itemsLeftDisplay = document.querySelector("#items-left");
const filterGroup = document.querySelector(".filter-group");
const filterButtons = document.querySelectorAll(".filter-btn");

function addTask(text) {
  const cleanText = String(text).trim();
  if (!cleanText) return;

  tasks.push({
    id: Date.now(),
    text: cleanText,
    completed: false,
  });
}

function toggleTask(id) {
  const target = tasks.find((t) => t.id === Number(id));
  if (target) {
    target.completed = !target.completed;
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== Number(id));
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((t) => !t.completed);
  }
  if (currentFilter === "completed") {
    return tasks.filter((t) => t.completed);
  }
  return tasks;
}

function getActiveCount() {
  return tasks.filter((t) => !t.completed).length;
}

function render() {
  if (!taskList) return;

  taskList.textContent = "";

  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.classList.add("empty-state");
    emptyLi.textContent = "No tasks found in this view.";
    taskList.appendChild(emptyLi);
  } else {
    for (const task of visibleTasks) {
      const li = document.createElement("li");
      li.classList.add("task-item");
      if (task.completed) {
        li.classList.add("is-completed");
      }
      li.dataset.id = String(task.id);

      const leftDiv = document.createElement("div");
      leftDiv.classList.add("task-left");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.classList.add("task-checkbox");
      checkbox.checked = task.completed;
      checkbox.setAttribute(
        "aria-label",
        `Mark "${task.text}" as ${task.completed ? "incomplete" : "complete"}`
      );

      const textSpan = document.createElement("span");
      textSpan.classList.add("task-text");
      textSpan.textContent = task.text;

      leftDiv.appendChild(checkbox);
      leftDiv.appendChild(textSpan);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.classList.add("btn-delete");
      deleteBtn.textContent = "✕";
      deleteBtn.setAttribute("aria-label", "Delete task");

      li.appendChild(leftDiv);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    }
  }

  if (itemsLeftDisplay) {
    const activeCount = getActiveCount();
    itemsLeftDisplay.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;
  }
}

if (taskForm && taskInput) {
  taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (!text) return;

    addTask(text);
    taskInput.value = "";
    taskInput.focus();
    render();
  });
}

if (taskList) {
  taskList.addEventListener("click", (event) => {
    const taskItem = event.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = taskItem.dataset.id;

    if (event.target.closest(".task-checkbox")) {
      toggleTask(taskId);
      render();
    } else if (event.target.closest(".btn-delete")) {
      deleteTask(taskId);
      render();
    }
  });
}

if (filterGroup) {
  filterGroup.addEventListener("click", (event) => {
    const clickedBtn = event.target.closest(".filter-btn");
    if (!clickedBtn) return;

    for (const btn of filterButtons) {
      btn.classList.remove("active");
    }
    clickedBtn.classList.add("active");
    currentFilter = clickedBtn.dataset.filter;
    render();
  });
}

render();

console.log("--- 🧪 Session 08 Homework 01 Verification Suite ---");
console.assert(
  typeof addTask === "function",
  "Assertion failed: addTask should be a function"
);
console.assert(
  typeof toggleTask === "function",
  "Assertion failed: toggleTask should be a function"
);
console.assert(
  typeof deleteTask === "function",
  "Assertion failed: deleteTask should be a function"
);
console.assert(
  typeof getFilteredTasks === "function",
  "Assertion failed: getFilteredTasks should be a function"
);
console.assert(
  typeof getActiveCount === "function",
  "Assertion failed: getActiveCount should be a function"
);
console.assert(
  getActiveCount() === 2,
  "Assertion failed: initial active task count should equal 2"
);
console.assert(
  getFilteredTasks().length === 3,
  "Assertion failed: initial filtered tasks length should equal 3"
);
console.log("✅ State functions loaded and verified successfully!");