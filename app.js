const path = require('path');
const taskManager = require('./taskManager');
const fileHandler = require('./fileHandler');




const filePath = path.join(__dirname, 'task.json');

let tasks = fileHandler.loadTasks(filePath);


taskManager.addTask(tasks, "Work on laundry");
taskManager.addTask(tasks, "Clean room")

taskManager.listTasks(tasks);

fileHandler.saveTasks(filePath, tasks);

