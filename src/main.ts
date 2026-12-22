// // Application information
// const appName = "Task Tracker";
// const appVersion = "1.0.0";

// // Task information
// const taskTitle = "Learn TypeScript";
// const taskDescription = "Practice TypeScript fundamentals";
// const priority: number = 3;
// const estimatedMinutes = 60;

// let spentMinutes = 20;
// let isCompleted = false;

// // Handle missing information
// const displayTitle = taskTitle || "Untitled task";
// const displayDescription = taskDescription || "No description provided";

// // Calculate time information
// let remainingMinutes = estimatedMinutes - spentMinutes;
// let exceededMinutes = 0;

// const timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;

// // Handle exceeded time
// if (remainingMinutes < 0) {
//   exceededMinutes = -remainingMinutes;
//   remainingMinutes = 0;
// }

// // Determine task status
// const status = isCompleted ? "Completed" : "Not completed";

// // Determine priority label
// let priorityLabel: string;

// switch (priority) {
//   case 1:
//     priorityLabel = "Low";
//     break;

//   case 2:
//     priorityLabel = "Medium";
//     break;

//   case 3:
//     priorityLabel = "High";
//     break;

//   default:
//     priorityLabel = "Unknown";
// }

// // Display task information
// console.log(`
// ================================
// ${appName} – Version ${appVersion}
// ================================

// Title: ${displayTitle}
// Description: ${displayDescription}

// Priority: ${priorityLabel}
// Status: ${status}

// --------------------------------
// Time information
// --------------------------------

// Estimated time: ${estimatedMinutes} minutes
// Spent time: ${spentMinutes} minutes
// Remaining time: ${remainingMinutes} minutes
// Exceeded time: ${exceededMinutes} minutes
// Time used: ${timeUsedPercentage}%

// ================================
// `);

// // Display priority warning
// if (priority === 3 && !isCompleted) {
//   console.log("Warning: This task has high priority!");
// }

// // Display time warnings
// if (spentMinutes > estimatedMinutes) {
//   console.log("Warning: Estimated time exceeded!");
// } else if (spentMinutes === estimatedMinutes && !isCompleted) {
//   console.log("Warning: No estimated time remaining!");
// }

// // Display completion message
// if (isCompleted) {
//   console.log("Great job! This task is completed.");
// }
// Task collection
// const tasks: string[] = [
//   "Learn TypeScript",
//   "Practice CSS",
//   "Learn Git",
//   "Update portfolio",
//   "Read documentation",
// ];

// Add a task
// const newTask = "Learn React";

// if (!tasks.includes(newTask)) {
//   tasks.push(newTask);
//   console.log(`Task added: ${newTask}`);
// } else {
//   console.log("Task already exists!");
// }

// Remove a task
// const taskToRemove = "Practice CSS";
// const index = tasks.indexOf(taskToRemove);

// if (index !== -1) {
//   tasks.splice(index, 1);
//   console.log(`Task removed: ${taskToRemove}`);
// } else {
//   console.log("Task not found!");
// }

// Search for a task
// const searchTask = "Learn Git";

// console.log(`\nSearch: ${searchTask}`);

// if (tasks.includes(searchTask)) {
//   console.log("Result: Task found!");
// } else {
//   console.log("Result: Task not found!");
// }

// Display task list
// console.log(`
// ================================
//           TASK TRACKER
// ================================
// `);

// if (tasks.length === 0) {
//   console.log("No tasks available.");
// } else {
//   for (let i = 0; i < tasks.length; i++) {
//     console.log(`${i + 1}. ${tasks[i]}`);
//   }
// }

// // Display statistics
// console.log(`
// --------------------------------
// Total tasks: ${tasks.length}
// ================================
// `);

// // Create a backup of the task list
// // const backupTasks = [...tasks];

// // Modify the backup
// // backupTasks.push("Learn Python");

// // Display original and backup
// console.log("Original tasks:");
// console.log(tasks);

// console.log("\nBackup tasks:");
// console.log(backupTasks);

//===============================
// Torsdag
//===============================
// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: TaskStatus;
  estimatedMinutes: number;
  spentMinutes: number;
  createdAt: string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Application logic
// ========================================

// Validate task information
function validateTask(title: string, estimatedMinutes: number): string | null {
  if (title.trim() === "") {
    return "Task title cannot be empty!";
  }

  if (
    !Number.isFinite(estimatedMinutes) ||
    estimatedMinutes <= 0 ||
    !Number.isInteger(estimatedMinutes)
  ) {
    return "Estimated time must be a positive whole number!";
  }

  return null;
}

// Create a new task
function addTask(
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  const validationError = validateTask(title, estimatedMinutes);
  if (validationError !== null) {
    console.log(validationError);
    return undefined;
  }

  const task: Task = {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description?.trim() || undefined,
    priority,
    status: "todo",
    estimatedMinutes,
    spentMinutes: 0,
    createdAt: new Date().toISOString(),
  };

  tasks.push(task);

  console.log(`Task added: ${task.title}`);

  return task;
}

// Get all tasks
function getTasks(): Task[] {
  return tasks;
}

// Find a task by ID
function getTaskById(id: string): Task | undefined {
  return tasks.find((task) => task.id === id);
}

// Update an existing task
function updateTask(
  id: string,
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  const validationError = validateTask(title, estimatedMinutes);

  if (validationError !== null) {
    console.log(validationError);
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

// Update task status
function updateTaskStatus(id: string, status: TaskStatus): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  task.status = status;

  console.log(`Task status updated: ${task.title} (${status})`);
}

// Register spent time
function addSpentTime(id: string, minutes: number): void {
  const task = getTaskById(id);

  if (!task) {
    console.log("Task not found!");
    return;
  }

  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.log("Spent time must be greater than zero!");
    return;
  }

  task.spentMinutes += minutes;

  console.log(`Added ${minutes} minutes to: ${task.title}`);
}

// Remove a task
function removeTask(id: string): void {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    console.log("Task not found!");
    return;
  }

  const removedTask = tasks[index];

  tasks.splice(index, 1);

  console.log(`Task removed: ${removedTask.title}`);
}

// Search for tasks
function searchTasks(query: string): Task[] {
  const searchQuery = query.toLowerCase();

  return tasks.filter((task) => task.title.toLowerCase().includes(searchQuery));
}

// Get tasks by status
function getTasksByStatus(status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

// Get completed tasks
function getCompletedTasks(): Task[] {
  return getTasksByStatus("completed");
}

// Get pending tasks
function getPendingTasks(): Task[] {
  return tasks.filter((task) => task.status !== "completed");
}

// Get tasks sorted by title
function getSortedTasks(): Task[] {
  return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

// Get the number of tasks
function getTaskCount(taskList: Task[] = tasks): number {
  return taskList.length;
}

// Get a readable priority label
function getPriorityLabel(priority: Priority): string {
  switch (priority) {
    case "low":
      return "Low";

    case "medium":
      return "Medium";

    case "high":
      return "High";
  }
}

// Get a readable status label
function getStatusLabel(status: TaskStatus): string {
  switch (status) {
    case "todo":
      return "To Do";

    case "in-progress":
      return "In Progress";

    case "completed":
      return "Completed";
  }
}

// Create an independent backup
function getBackup(): Task[] {
  return structuredClone(tasks);
}

function createTaskCard(task: Task): HTMLLIElement {
  // Create task card

  const taskCard = document.createElement("li");

  taskCard.classList.add("task-card");
  taskCard.dataset.taskId = task.id;

  // Create task header

  const header = document.createElement("div");
  header.classList.add("task-card-header");

  const content = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = task.title;

  const description = document.createElement("p");

  description.classList.add("task-description");

  description.textContent = task.description ?? "No description provided";

  content.append(title, description);
  header.append(content);
  taskCard.append(header);

  // Create task metadata

  const meta = document.createElement("div");
  meta.classList.add("task-meta");

  // Priority badge

  const priority = document.createElement("span");

  priority.classList.add("badge", `priority-${task.priority}`);

  priority.textContent = `${getPriorityLabel(task.priority)} priority`;

  // Status badge

  const status = document.createElement("span");

  status.classList.add("badge", `status-${task.status}`);

  status.textContent = getStatusLabel(task.status);

  meta.append(priority, status);
  taskCard.append(meta);

  // Calculate remaining and exceeded time

  let remainingMinutes = task.estimatedMinutes - task.spentMinutes;

  let exceededMinutes = 0;

  if (remainingMinutes < 0) {
    exceededMinutes = -remainingMinutes;
    remainingMinutes = 0;
  }

  // Create time information

  const timeContainer = document.createElement("div");
  timeContainer.classList.add("task-time");

  const estimatedTime = document.createElement("span");

  estimatedTime.textContent = `Estimated: ${task.estimatedMinutes} min`;

  const spentTime = document.createElement("span");

  spentTime.textContent = `Spent: ${task.spentMinutes} min`;

  const remainingTime = document.createElement("span");

  remainingTime.textContent = `Remaining: ${remainingMinutes} min`;
  timeContainer.append(estimatedTime, spentTime, remainingTime);

  // Display exceeded time if necessary

  if (exceededMinutes > 0) {
    const exceededTime = document.createElement("span");

    exceededTime.classList.add("time-exceeded");

    exceededTime.textContent = `Exceeded: ${exceededMinutes} min`;

    timeContainer.append(exceededTime);
  }
  taskCard.append(timeContainer);

  // Create date information

  const createdDate = document.createElement("p");
  createdDate.classList.add("task-date");

  const formattedDate = new Date(task.createdAt).toLocaleDateString("sv-SE");

  createdDate.textContent = `Created: ${formattedDate}`;

  taskCard.append(createdDate);

  // Create status select

  const statusSelect = document.createElement("select");

  statusSelect.setAttribute("aria-label", `Change status for ${task.title}`);

  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

  statuses.forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = getStatusLabel(status);
    statusSelect.append(option);
  });
  statusSelect.value = task.status;

  statusSelect.addEventListener("change", () => {
    const newStatus = statusSelect.value;

    if (
      newStatus === "todo" ||
      newStatus === "in-progress" ||
      newStatus === "completed"
    ) {
      updateTaskStatus(task.id, newStatus);
      renderApp();
    }
  });

  // Extra: Create add time button

  const addTimeButton = document.createElement("button");

  addTimeButton.type = "button";
  addTimeButton.textContent = "+15 min";
  addTimeButton.classList.add("button");

  addTimeButton.setAttribute("aria-label", `Add 15 minutes to ${task.title}`);

  addTimeButton.addEventListener("click", () => {
    addSpentTime(task.id, 15);

    renderApp();
  });

  // Create actions container
  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  // Create delete button
  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.classList.add("button", "button-danger");

  // Register event listener
  deleteButton.addEventListener("click", () => {
    // console.log(task.id);
    removeTask(task.id);

    renderApp();
  });

  // Append elements
  actions.append(statusSelect, addTimeButton, deleteButton);
  taskCard.append(actions);

  return taskCard;
}

function getVisibleTasks(): Task[] {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");
  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");

  const query = searchInput?.value ?? "";
  const status = statusFilter?.value ?? "all";
  let visibleTasks = searchTasks(query);

  if (status !== "all") {
    visibleTasks = visibleTasks.filter((task) => task.status === status);
  }

  return visibleTasks;
}

// ========================================
// Rendering
// ========================================

function showFormError(message: string): void {
  const errorElement = document.querySelector("#form-error");
  if (errorElement) {
    errorElement.textContent = message;
  }
}

function renderTasks(taskList: Task[] = tasks): void {
  const taskListElement = document.querySelector("#task-list");

  const emptyState = document.querySelector<HTMLElement>("#empty-state");

  if (!taskListElement || !emptyState) {
    return;
  }
  taskListElement.replaceChildren();

  emptyState.hidden = taskList.length !== 0;

  taskList.forEach((task) => {
    const taskCard = createTaskCard(task);
    taskListElement.append(taskCard);
  });
}

function renderStatistics(): void {
  const totalTasks = getTaskCount();

  const completedTasks = getCompletedTasks().length;

  const totalElement = document.querySelector("#total-tasks");

  const completedElement = document.querySelector("#completed-tasks");

  if (totalElement) {
    totalElement.textContent = String(totalTasks);
  }
  if (completedElement) {
    completedElement.textContent = String(completedTasks);
  }
}

function renderApp(): void {
  renderTasks(getVisibleTasks());
  renderStatistics();
}
// ========================================
// Event handling
// ========================================

function initilizeFormEvents(): void {
  const newTaskButton =
    document.querySelector<HTMLButtonElement>("#new-task-button");

  const formSection = document.querySelector<HTMLElement>("#task-form-section");
  const form = document.querySelector<HTMLFormElement>("#task-form");
  const titleInput = document.querySelector<HTMLInputElement>("#task-title");
  const descriptionInput =
    document.querySelector<HTMLTextAreaElement>("#task-description");
  const priorityInput =
    document.querySelector<HTMLSelectElement>("#task-priority");
  const estimatedMinutesInput = document.querySelector<HTMLInputElement>(
    "#task-estimated-minutes",
  );

  if (newTaskButton && formSection) {
    newTaskButton.disabled = false;

    newTaskButton.addEventListener("click", () => {
      formSection.hidden = false;
    });
  }
  if (
    form &&
    titleInput &&
    descriptionInput &&
    priorityInput &&
    estimatedMinutesInput
  ) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      // Clear previous error message
      showFormError("");

      // Read form values
      const title = titleInput.value.trim();
      const description = descriptionInput.value.trim();
      const priority = priorityInput.value;
      const estimatedMinutes = estimatedMinutesInput.valueAsNumber;
      // Validate priority
      if (priority !== "low" && priority !== "medium" && priority !== "high") {
        showFormError("Invalid priority!");
        return;
      }
      // Validate task
      const validationError = validateTask(title, estimatedMinutes);

      if (validationError) {
        showFormError(validationError);
        return;
      }
      // Temporary demonstration
      //   console.log({ title, description, priority, estimatedMinutes });

      const task = addTask(title, priority, estimatedMinutes, description);
      if (!task) {
        showFormError("Could not create task!");
        return;
      }
      renderApp();
    });
  }
}

function initializeEvents(): void {
  const searchInput = document.querySelector<HTMLInputElement>("#task-search");

  const statusFilter =
    document.querySelector<HTMLSelectElement>("#status-filter");

  if (searchInput) {
    searchInput.disabled = false;

    searchInput.addEventListener("input", renderApp);
  }
  if (statusFilter) {
    statusFilter.disabled = false;
    statusFilter.addEventListener("change", renderApp);
  }

  initilizeFormEvents();
}
// ========================================
// Application
// ========================================

const firstTask = addTask(
  "Learn TypeScript",
  "high",
  60,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask(
  "Practice modern CSS",
  "high",
  90,
  "Practice Flexbox and Grid",
);

const thirdTask = addTask("Learn Git", "low", 30);

const fourthTask = addTask(
  "Update portfolio",
  "medium",
  120,
  "Add recent projects to portfolio",
);

if (secondTask) {
  updateTaskStatus(secondTask.id, "in-progress");
  addSpentTime(secondTask.id, 20);
}

if (fourthTask) {
  updateTaskStatus(fourthTask.id, "completed");
}

initializeEvents();
renderApp();

// const button = document.createElement("button");
// button.textContent = "Delete";

// button.addEventListener("click", () => {
//   console.log("Delete button clicked");
// });

// function handleNewTaskClick(event: Event): void {
//   console.log(event);
// }

// const newTaskButton =
//   document.querySelector<HTMLButtonElement>("#new-task-button");

// if (newTaskButton) {
//   newTaskButton.disabled = false;

//   newTaskButton.addEventListener("click", handleNewTaskClick);
// }

// const searchInput = document.querySelector<HTMLInputElement>("#task-search");

// if (searchInput) {
//   searchInput.disabled = false;

//   searchInput.addEventListener("input", () => {
//     console.log(searchInput.value);
//   });
// }
