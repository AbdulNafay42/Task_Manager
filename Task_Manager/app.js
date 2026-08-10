const fs = require('fs')
const taskManager = require('./taskManager')

console.log("Application Started");


taskManager.addTask("Learn Express 22")
taskManager.listTasks()
taskManager.deleteTask(1)
taskManager.updateTask(4, "hahahah")
// taskManager.completeTask(5)
taskManager.toggleTask(2)