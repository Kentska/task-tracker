// console.log("Welcome to Task Tracker!");
// console.log("Version 1.0.0");
// console.log("Application started");
// let taskTitle: string = "Learn TypeScript";

// console.log(taskTitle);

//Application information
const appName: string = "Task Tracker";
let appVersion: string = "1.0.0";

// // Task information
const taskTitle: string = "Learn TypeScript";
const taskDescription: string = "Practice TypeScript fundamentals";
let priority: number = 3;
let estimatedMinutes: number = 60;

let spentMinutes: number = 20;
let isCompleted: boolean = false;

//Handle missing information
const displayTitle = taskTitle || "Untitled Task";
const displayDescription = taskDescription || "No description provided";

const timeUsedPercentage = (spentMinutes / estimatedMinutes) * 100;

// Determine task status
const status = isCompleted ? "Completed" : " Not completed";
// console.log(`Status: ${status}`);

// Determine priority label
let priorityLabel: string = "";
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
// console.log(`Priority level:  ${priorityLabel}`);

// console.log(
//   `${appName}: Återstående tid`,
//   `${estimatedMinutes - spentMinutes} minuter`,
// );
// const timeUsedPrecentage = Math.round((spentMinutes / estimatedMinutes) * 100);
// console.log(`Time used: ${timeUsedPrecentage}%`);

// const appName: string = "Task Tracker";
// const taskDescription: string = "Practice TypeScript fundamentals";

// console.log(`Application: ${appName || "Untitled task"}`);
// console.log(
//   `Task description: ${taskDescription || "No description provided"}`,
// );

// const estimatedMinutes: number = 60;
// const spentMinutes: number = 75;
const spentMoreThanEstimated = spentMinutes > estimatedMinutes;
let remainingMinutes: number = 0;
let overtimeMinutes: number = 0;
if (spentMoreThanEstimated) {
  overtimeMinutes = spentMinutes - estimatedMinutes;
} else {
  remainingMinutes = estimatedMinutes - spentMinutes;
}
// console.log(`Remaining time: ${remainingMinutes} minutes`);
// console.log(`Overtime: ${overtimeMinutes} minutes`);

console.log(
  `===============================
 ${appName} - Version ${appVersion}
===============================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${status}

===============================
Time information
===============================

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${remainingMinutes} minutes
Overtime: ${overtimeMinutes} minutes
Time used: ${timeUsedPercentage}%

===============================
`,
);
