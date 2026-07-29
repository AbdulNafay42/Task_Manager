const fs = require('fs')
const taskManager = require('./taskManager')

console.log("Application Started");
//"utf8" tells Node.js: "Convert those bytes into readable text."
const data = fs.readFileSync("tasks.json", "utf8")
const tasks = JSON.parse(data)
tasks.push({
    id: 1,
    title: "Learn Node.js",
    completed: false
})

fs.writeFileSync("tasks.json", JSON.stringify(tasks, null, 2))

console.log(data);
console.log(tasks);

taskManager.welcome()
taskManager.addTask()
taskManager.listTasks()
taskManager.deleteTask()