// Array that stores all tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Displays all tasks when the page loads
displayTasks();

// Function to add a new task
function addTask() {
  try {
    const input = document.getElementById("taskInput");

    const text = input.value.trim();

    // Throw an error if the user enters empty text
    if (text === "") {
      throw new Error("Task cannot be empty");
    }

    const task = {
      id: Date.now(),

      title: text,

      completed: false,
    };

    tasks.push(task);

    saveTasks();

    displayTasks();

    input.value = "";

    Swal.fire("Task Added", "Your task was created successfully", "success");
  } catch (error) {
    Swal.fire("Error", error.message, "error");
  }
}

// Function to display tasks on the webpage
function displayTasks(taskArray = tasks) {
  const list = document.getElementById("taskList");

  list.innerHTML = "";

  taskArray.forEach((task) => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `

        ${task.title}

        <div class="task-buttons">

        <button onclick="completeTask(${task.id})">
        Complete
        </button>


        <button onclick="editTask(${task.id})">
        Edit
        </button>


        <button onclick="deleteTask(${task.id})">
        Delete
        </button>

        </div>

        `;

    list.appendChild(li);
  });

  updateStatistics();
}

// Function to delete a task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  saveTasks();

  displayTasks();
}

// Function to edit a task
function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (task) {
    const newText = prompt("Edit task:", task.title);

    if (newText && newText.trim() !== "") {
      task.title = newText;

      saveTasks();

      displayTasks();
    }
  }
}

// Function to mark a task as completed
function completeTask(id) {
  const task = tasks.find((task) => task.id === id);

  if (task) {
    task.completed = true;

    saveTasks();

    displayTasks();
  }
}

// Saves tasks into browser storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Uses ES6 filter() to show completed tasks
function showCompletedTasks() {
  const completed = tasks.filter((task) => task.completed);

  displayTasks(completed);
}

// Uses ES6 filter() to show pending tasks
function showPendingTasks() {
  const pending = tasks.filter((task) => !task.completed);

  displayTasks(pending);
}

// Shows every task
function showAllTasks() {
  displayTasks(tasks);
}

// Uses ES6 map() and reduce() to create statistics
function updateStatistics() {
  const titles = tasks.map((task) => task.title);

  const total = titles.length;

  const completed = tasks.filter((task) => task.completed).length;

  document.getElementById("taskStats").innerHTML = `
    Total tasks: ${total}<br>
    Completed: ${completed}<br>
    Pending: ${total - completed}
    `;
}

// Recursive function to count tasks
function recursiveCount(index) {
  if (index === tasks.length) {
    return 0;
  }

  return 1 + recursiveCount(index + 1);
}

// Function demonstrating recursion usage
function showRecursiveCount() {
  const count = recursiveCount(0);

  console.log("Recursive task count:", count);
}

// Run recursion example
showRecursiveCount();
