// script.js

// Global functions, accessible via onclick in HTML
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const task = { text: taskText, completed: false };
  renderTask(task);
  saveTask(task);
  taskInput.value = "";
}

function renderTask(task) {
  const taskList = document.getElementById("taskList");
  const li = document.createElement("li");
  if (task.completed) {
    li.classList.add("completed");
  }

  const span = document.createElement("span");
  span.textContent = task.text;
  span.className = "task-text";
  
  const buttonsDiv = document.createElement("div");
  buttonsDiv.className = "task-buttons";

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✓";
  completeBtn.className = "complete-btn";
  completeBtn.onclick = function() {
    toggleComplete(li, task);
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.className = "edit-btn";
  editBtn.onclick = function() {
    editTask(li, task);
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function() {
    li.remove();
    deleteTask(task);
  };
  
  buttonsDiv.appendChild(completeBtn);
  buttonsDiv.appendChild(editBtn);
  buttonsDiv.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttonsDiv);
  taskList.appendChild(li);
}

function toggleComplete(li, task) {
  task.completed = !task.completed;
  li.classList.toggle("completed");
  updateTaskInStorage(task);
}

function editTask(li, task) {
  const newText = prompt("Edit your task:", task.text);
  if (newText !== null && newText.trim() !== "") {
    task.text = newText.trim();
    li.querySelector('.task-text').textContent = newText.trim();
    updateTaskInStorage(task);
  }
}

function deleteTask(taskToRemove) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(task => task.text !== taskToRemove.text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskInStorage(updatedTask) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskIndex = tasks.findIndex(task => task.text === updatedTask.text);
  if (taskIndex !== -1) {
    tasks[taskIndex] = updatedTask;
  }
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveTask(task) {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Event listener for loading tasks when the page loads
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
});

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task));
}   