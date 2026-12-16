// Application information
const appName = "Task Tracker";
const appVersion = "1.0.0";

// Task information
const taskTitle = "Learn TypeScript";
const taskDescription = "Practice TypeScript fundamentals";
const priority: number = 3;
const estimatedMinutes = 60;

let spentMinutes = 20;
let isCompleted = false;

// Handle missing information
const displayTitle = taskTitle || "Untitled task";
const displayDescription = taskDescription || "No description provided";

// Calculate time information
let remainingMinutes = estimatedMinutes - spentMinutes;
let exceededMinutes = 0;

const timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;

// Handle exceeded time
if (remainingMinutes < 0) {
  exceededMinutes = -remainingMinutes;
  remainingMinutes = 0;
}

// Determine task status
const status = isCompleted ? "Completed" : "Not completed";

// Determine priority label
let priorityLabel: string;

switch (priority) {
  case 1:
    priorityLabel = "Low";
    break;

  case 2:
    priorityLabel = "Medium";
    break;

  case 3:
    priorityLabel = "High";
    break;

  default:
    priorityLabel = "Unknown";
}

// Display task information
console.log(`
================================
${appName} – Version ${appVersion}
================================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${status}

--------------------------------
Time information
--------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Exceeded time: ${exceededMinutes} minutes
Time used: ${timeUsedPercentage}%

================================
`);

// Display priority warning
if (priority === 3 && !isCompleted) {
  console.log("Warning: This task has high priority!");
}

// Display time warnings
if (spentMinutes > estimatedMinutes) {
  console.log("Warning: Estimated time exceeded!");
} else if (spentMinutes === estimatedMinutes && !isCompleted) {
  console.log("Warning: No estimated time remaining!");
}

// Display completion message
if (isCompleted) {
  console.log("Great job! This task is completed.");
}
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
// Functions
// ========================================

// Validate task information
function validateTask(title: string, estimatedMinutes: number): boolean {
  if (title.trim() === "") {
    console.log("Task title cannot be empty!");
    return false;
  }

  if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
    console.log("Estimated time must be greater than zero!");
    return false;
  }

  return true;
}

// Create a new task
function addTask(
  title: string,
  priority: Priority,
  estimatedMinutes: number,
  description?: string,
): Task | undefined {
  if (!validateTask(title, estimatedMinutes)) {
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

  if (!validateTask(title, estimatedMinutes)) {
    return;
  }

  task.title = title.trim();
  task.description = description?.trim() || undefined;
  task.priority = priority;
  task.estimatedMinutes = estimatedMinutes;

  console.log(`Task updated: ${task.title}`);
}

// // Mark a task as completed
// function completeTask(id: string): void {
//   const task = getTaskById(id);

//   if (!task) {
//     console.log("Task not found!");
//     return;
//   }

//   task.isCompleted = true;

//   console.log(`Task completed: ${task.title}`);
// }

// // Reopen a completed task
// function reopenTask(id: string): void {
//   const task = getTaskById(id);

//   if (!task) {
//     console.log("Task not found!");
//     return;
//   }

//   task.isCompleted = false;

//   console.log(`Task reopened: ${task.title}`);
// }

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

// Display a task list
function displayTasks(taskList: Task[] = tasks): void {
  console.log(`
================================
          TASK TRACKER
================================
`);

  if (taskList.length === 0) {
    console.log("No tasks available.");
  } else {
    taskList.forEach((task, index) => {
      const {
        title,
        description,
        priority,
        status,
        estimatedMinutes,
        spentMinutes,
        createdAt,
      } = task;

      const displayDescription = description ?? "No description provided";

      const priorityLabel = getPriorityLabel(priority);
      const statusLabel = getStatusLabel(status);

      let remainingMinutes = estimatedMinutes - spentMinutes;

      let exceededMinutes = 0;

      if (remainingMinutes < 0) {
        exceededMinutes = -remainingMinutes;
        remainingMinutes = 0;
      }

      const formattedDate = new Date(createdAt).toLocaleDateString("sv-SE");

      console.log(`${index + 1}. ${title}`);
      console.log("--------------------------------");

      console.log(`Description: ${displayDescription}`);
      console.log(`Priority: ${priorityLabel}`);
      console.log(`Status: ${statusLabel}`);
      console.log(`Estimated time: ${estimatedMinutes} minutes`);
      console.log(`Spent time: ${spentMinutes} minutes`);
      console.log(`Remaining time: ${remainingMinutes} minutes`);

      if (exceededMinutes > 0) {
        console.log(`Exceeded time: ${exceededMinutes} minutes`);
      }

      console.log(`Created: ${formattedDate}`);
      console.log("");
    });
  }

  console.log(`
================================
Total tasks: ${getTaskCount(taskList)}
================================
`);
}

// Display application statistics
function displayStatistics(): void {
  const totalTasks = getTaskCount();
  const completedTasks = getCompletedTasks().length;
  const pendingTasks = getPendingTasks().length;

  const completionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  console.log(`
================================
          STATISTICS
================================

Total tasks: ${totalTasks}
Completed: ${completedTasks}
Pending: ${pendingTasks}
Completion rate: ${completionRate.toFixed(0)}%

================================
`);
}

// Create an independent backup
function getBackup(): Task[] {
  return structuredClone(tasks);
}

// ========================================
// Application
// ========================================

// Test statistics with no tasks
console.log("\n--- Empty application ---");

displayStatistics();

// Create tasks
console.log("\n--- Create tasks ---");

const firstTask = addTask(
  "Learn TypeScript",
  "high",
  60,
  "Practice TypeScript fundamentals",
);

const secondTask = addTask(
  "Practice CSS",
  "medium",
  45,
  "Practice CSS layouts",
);

const thirdTask = addTask("Learn Git", "low", 30);

const fourthTask = addTask(
  "Update portfolio",
  "medium",
  120,
  "Add recent projects to portfolio",
);

const fifthTask = addTask("Read documentation", "low", 30);

// Display all tasks
console.log("\n--- All tasks ---");

displayTasks(getTasks());

// Find a task
console.log("\n--- Find task ---");

if (firstTask) {
  console.log(getTaskById(firstTask.id));
}

// Update a task
console.log("\n--- Update task ---");

if (secondTask) {
  updateTask(
    secondTask.id,
    "Practice modern CSS",
    "high",
    90,
    "Practice Flexbox and Grid",
  );
}

// Register spent time
console.log("\n--- Register spent time ---");

if (firstTask) {
  addSpentTime(firstTask.id, 30);
  addSpentTime(firstTask.id, 40);
}

if (secondTask) {
  addSpentTime(secondTask.id, 20);
}

if (thirdTask) {
  addSpentTime(thirdTask.id, 15);
}

// Update task statuses
console.log("\n--- Update task statuses ---");

if (firstTask) {
  updateTaskStatus(firstTask.id, "in-progress");
  updateTaskStatus(firstTask.id, "completed");
}

if (secondTask) {
  updateTaskStatus(secondTask.id, "in-progress");
}

if (thirdTask) {
  updateTaskStatus(thirdTask.id, "in-progress");
  updateTaskStatus(thirdTask.id, "todo");
}

if (fourthTask) {
  updateTaskStatus(fourthTask.id, "completed");
}

// // Complete tasks
// console.log("\n--- Complete tasks ---");

// if (firstTask) {
//   completeTask(firstTask.id);
// }

// if (thirdTask) {
//   completeTask(thirdTask.id);
// }

// if (fourthTask) {
//   completeTask(fourthTask.id);
// }

// // Reopen a task
// console.log("\n--- Reopen task ---");

// if (thirdTask) {
//   reopenTask(thirdTask.id);
// }

// Remove a task
console.log("\n--- Remove task ---");

if (fifthTask) {
  removeTask(fifthTask.id);
}

// Display updated task list
console.log("\n--- Updated task list ---");

displayTasks();

// Search for tasks
console.log("\n--- Search results: learn ---");

displayTasks(searchTasks("learn"));

// Test case-insensitive search
console.log("\n--- Search results: LEARN ---");

displayTasks(searchTasks("LEARN"));

// Search without matches
console.log("\n--- Search results: Python ---");

displayTasks(searchTasks("Python"));

// Display tasks by status
console.log("\n--- To do tasks ---");

displayTasks(getTasksByStatus("todo"));

console.log("\n--- In progress tasks ---");

displayTasks(getTasksByStatus("in-progress"));

console.log("\n--- Completed tasks ---");

displayTasks(getCompletedTasks());

console.log("\n--- Pending tasks ---");

displayTasks(getPendingTasks());

// Display sorted tasks
console.log("\n--- Sorted tasks ---");

displayTasks(getSortedTasks());

// Verify that the original order is unchanged
console.log("\n--- Original task order ---");

displayTasks();

// Display statistics
console.log("\n--- Application statistics ---");

displayStatistics();

// Create a backup
console.log("\n--- Create backup ---");

const backupTasks = getBackup();

const backupTask = backupTasks[0];

if (backupTask) {
  backupTask.title = "Modified backup task";
  backupTask.priority = "low";
  backupTask.status = "todo";
}

console.log("Original tasks:");
console.log(tasks);

console.log("\nBackup tasks:");
console.log(backupTasks);

// Test invalid task information
console.log("\n--- Test invalid task information ---");

addTask("", "medium", 30);
addTask("   ", "medium", 30);
addTask("Invalid estimated time", "medium", -10);
addTask("Zero estimated time", "medium", 0);
addTask("Invalid number", "medium", NaN);

// Test invalid updates
console.log("\n--- Test invalid updates ---");

if (firstTask) {
  updateTask(firstTask.id, "", "high", 60);
  updateTask(firstTask.id, "Invalid update", "high", -20);
}

// Test invalid spent time
console.log("\n--- Test invalid spent time ---");

if (firstTask) {
  addSpentTime(firstTask.id, -10);
  addSpentTime(firstTask.id, 0);
  addSpentTime(firstTask.id, NaN);
}

// Test invalid IDs
console.log("\n--- Test invalid IDs ---");

console.log(getTaskById("invalid-id"));

updateTask("invalid-id", "Unknown task", "medium", 30);
updateTaskStatus("invalid-id", "completed");
addSpentTime("invalid-id", 20);
removeTask("invalid-id");

// Test an empty task list
console.log("\n--- Empty task list ---");

displayTasks([]);

// Display final result
console.log("\n--- Final task list ---");

displayTasks();

displayStatistics();

const totalElement = document.querySelector("#total-tasks");
if (totalElement) {
  totalElement.textContent = String(getTaskCount());
}

const taskListElement = document.querySelector("#task-list");

if (taskListElement) {
  //========================
  //   const firstItem = document.createElement("li");
  //   firstItem.textContent = "Learn TypeScript";
  //   const secondItem = document.createElement("li");
  //   secondItem.textContent = "Practice CSS";
  //   taskListElement.append(firstItem);
  //   taskListElement.append(secondItem);
  //   const thirdItem = document.createElement("li");
  //   thirdItem.textContent = "Learn Git";
  //   taskListElement.prepend(thirdItem); // Prepend the third item to the beginning of the list
  //==========================

  // Skapa en nästlad struktur med element för en uppgiftskort (task card)
  //=========================
  const taskCard = document.createElement("li");
  taskCard.classList.add("task-card");

  const title = document.createElement("h3");
  title.textContent = "Learn TypeScript";

  const description = document.createElement("p");
  description.textContent = " Practice TypeScript fundamentals";
  description.classList.add("task-description");

  taskCard.append(title, description);
  taskListElement.append(taskCard);
  //=========================
}

// Exempel som är vanligt förekommande
// const newTaskButton = document.querySelector("#new-task-button");

// if (newTaskButton) {
// 	console.log(newTaskButton.getAttribute("id"));

// 	newTaskButton.setAttribute("title", "Create a new task");
// }

// // Display completed tasks
// console.log("\n--- Completed tasks ---");

// displayTasks(getCompletedTasks());

// // Display pending tasks
// console.log("\n--- Pending tasks ---");

// displayTasks(getPendingTasks());

// // Display sorted tasks
// console.log("\n--- Sorted tasks ---");

// displayTasks(getSortedTasks());

// // Verify that the original order is unchanged
// console.log("\n--- Original task order ---");

// displayTasks();

// // Display statistics
// console.log("\n--- Application statistics ---");

// displayStatistics();

// // Create a backup
// console.log("\n--- Create backup ---");

// const backupTasks = getBackup();

// const backupTask = backupTasks[0];

// if (backupTask) {
//   backupTask.title = "Modified backup task";
//   backupTask.priority = 1;
// }

// console.log("Original tasks:");
// console.log(tasks);

// console.log("\nBackup tasks:");
// console.log(backupTasks);

// // Test invalid task information
// console.log("\n--- Test invalid task information ---");

// addTask("", 2, 30);
// addTask("   ", 2, 30);
// addTask("Invalid priority", 5, 30);
// addTask("Invalid estimated time", 2, -10);
// addTask("Zero estimated time", 2, 0);
// addTask("Invalid number", 2, NaN);

// // Test invalid updates
// console.log("\n--- Test invalid updates ---");

// if (firstTask) {
//   updateTask(firstTask.id, "", 3, 60);
//   updateTask(firstTask.id, "Invalid update", 8, 60);
//   updateTask(firstTask.id, "Invalid update", 3, -20);
// }

// // Test invalid spent time
// console.log("\n--- Test invalid spent time ---");

// if (firstTask) {
//   addSpentTime(firstTask.id, -10);
//   addSpentTime(firstTask.id, 0);
//   addSpentTime(firstTask.id, NaN);
// }

// // Test invalid IDs
// console.log("\n--- Test invalid IDs ---");

// console.log(getTaskById("invalid-id"));

// updateTask("invalid-id", "Unknown task", 2, 30);
// completeTask("invalid-id");
// reopenTask("invalid-id");
// addSpentTime("invalid-id", 20);
// removeTask("invalid-id");

// // Test an empty task list
// console.log("\n--- Empty task list ---");

// displayTasks([]);

// // Display final result
// console.log("\n--- Final task list ---");

// displayTasks();

// displayStatistics();
// // ========================================
// Data
// ========================================

// const tasks: string[] = [
//   "Learn TypeScript",
//   "Practice CSS",
//   "Learn Git",
//   "Update portfolio",
//   "Read documentation",
// ];

// ========================================
// Functions
// ========================================

// Check if a task exists
// function taskExists(title: string): boolean {
//   return tasks.includes(title);
// }

// // Add a task
// function addTask(title: string): void {
//   const trimmedTitle = title.trim();

//   if (trimmedTitle === "") {
//     console.log("Task title cannot be empty!");
//     return;
//   }

//   if (taskExists(trimmedTitle)) {
//     console.log("Task already exists!");
//     return;
//   }

//   tasks.push(trimmedTitle);

//   console.log(`Task added: ${trimmedTitle}`);
// }

// // Remove a task
// function removeTask(title: string): void {
//   const index = tasks.indexOf(title);

//   if (index === -1) {
//     console.log("Task not found!");
//     return;
//   }

//   tasks.splice(index, 1);

//   console.log(`Task removed: ${title}`);
// }

// // Get the number of tasks
// function getTaskCount(taskList: string[] = tasks): number {
//   return taskList.length;
// }

// // Search for tasks
// function searchTasks(query: string): string[] {
//   const searchQuery = query.toLowerCase();

//   return tasks.filter((task) => task.toLowerCase().includes(searchQuery));
// }

// // Get a sorted copy of the task list
// function getSortedTasks(): string[] {
//   return tasks.toSorted();
// }

// // Display a task list
// function displayTasks(taskList: string[] = tasks): void {
//   console.log(`
// ================================
//           TASK TRACKER
// ================================
// `);

//   if (taskList.length === 0) {
//     console.log("No tasks available.");
//   } else {
//     taskList.forEach((task, index) => {
//       console.log(`${index + 1}. ${task}`);
//     });
//   }

//   console.log(`
// --------------------------------
// Total tasks: ${getTaskCount(taskList)}
// ================================
// `);
// }

// // Create a backup of the task list
// function getBackup(): string[] {
//   return [...tasks];
// }

// // Remove all tasks
// function clearTasks(): void {
//   tasks.splice(0, tasks.length);

//   console.log("All tasks removed!");
// }

// ========================================
// Application
// ========================================

// // Add tasks
// console.log("\n--- Add tasks ---");

// addTask("Learn React");
// addTask("  Learn Python  ");
// addTask("Learn Git");
// addTask("");
// addTask("   ");

// // Remove tasks
// console.log("\n--- Remove tasks ---");

// removeTask("Practice CSS");
// removeTask("Learn Java");

// // Check if tasks exist
// console.log("\n--- Check tasks ---");

// console.log(`Learn Git exists: ${taskExists("Learn Git")}`);
// console.log(`Learn Java exists: ${taskExists("Learn Java")}`);

// // Display all tasks
// console.log("\n--- All tasks ---");

// displayTasks();

// // Display task count
// console.log("\n--- Task count ---");

// console.log(`Total tasks: ${getTaskCount()}`);

// // Search for tasks
// console.log("\n--- Search results: learn ---");

// displayTasks(searchTasks("learn"));

// // Test case-insensitive search
// console.log("\n--- Search results: LEARN ---");

// displayTasks(searchTasks("LEARN"));

// // Search without matches
// console.log("\n--- Search results: Java ---");

// displayTasks(searchTasks("Java"));

// // Display sorted tasks
// console.log("\n--- Sorted tasks ---");

// displayTasks(getSortedTasks());

// // Verify that the original order is unchanged
// console.log("\n--- Original task order ---");

// displayTasks();

// // Create a backup
// console.log("\n--- Backup ---");

// const backupTasks = getBackup();

// backupTasks.push("Backup task");

// console.log("Original tasks:", tasks);
// console.log("Backup tasks:", backupTasks);

// // Clear all tasks
// console.log("\n--- Clear tasks ---");

// clearTasks();

// displayTasks();

// // Add tasks to the empty list
// console.log("\n--- Add new tasks ---");

// addTask("Learn TypeScript");
// addTask("Learn Git");

// displayTasks();
