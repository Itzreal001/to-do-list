
const app = document.getElementById("app");

function createElement(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasksToStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskItem(taskText, isCompleted = false) {
  const li = createElement("li", "task");

  if (isCompleted) li.classList.add("completed");

  const span = createElement("span", "task-text", taskText);

  const actions = createElement("div", "task-actions");

  const completeBtn = createElement("button", "btn-complete", "✔");
  const deleteBtn = createElement("button", "btn-delete", "✖");

  actions.append(completeBtn, deleteBtn);
  li.append(span, actions);

  completeBtn.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateStorage();
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateStorage();
  });

  return li;
}

function handleAddTask() {
  const input = document.getElementById("taskField");
  const taskList = document.getElementById("taskList");
  const taskText = input.value.trim();

  if (taskText === "") return;

  const taskItem = createTaskItem(taskText);
  taskList.appendChild(taskItem);

  updateStorage(); 
  input.value = "";
  input.focus();
}

function updateStorage() {
  const taskEls = document.querySelectorAll(".task");
  const tasks = Array.from(taskEls).map((task) => {
    return {
      text: task.querySelector(".task-text").textContent,
      completed: task.classList.contains("completed"),
    };
  });
  saveTasksToStorage(tasks);
}

function createHeader() {
  const header = createElement("header", "header");
  const title = createElement("h1", "app-title", "To-Do List✅");
  header.appendChild(title);
  return header;
}

function createTaskInput() {
  const wrapper = createElement("div", "task-input");

  const input = createElement("input");
  input.type = "text";
  input.placeholder = "Add a new task...";
  input.id = "taskField";

  const addBtn = createElement("button", "btn-add", "+");
  addBtn.id = "addTaskBtn";

  wrapper.append(input, addBtn);
  return wrapper;
}

function createTaskList() {
  const list = createElement("ul", "task-list");
  list.id = "taskList";
  return list;
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // clear old
  const tasks = getTasksFromStorage();

  tasks.forEach((task) => {
    const taskItem = createTaskItem(task.text, task.completed);
    taskList.appendChild(taskItem);
  });
}

function renderApp() {
  app.innerHTML = "";

  app.appendChild(createHeader());
  app.appendChild(createTaskInput());
  app.appendChild(createTaskList());

  document.getElementById("addTaskBtn").addEventListener("click", handleAddTask);
  document.getElementById("taskField").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleAddTask();
  });

  renderTasks();
}

renderApp();
