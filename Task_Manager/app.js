const fs = require('fs')
const taskManager = require('./taskManager')

console.log("Application Started");


taskManager.addTask("Learn Express")
taskManager.listTasks()