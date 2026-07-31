const fs = require("fs");

function addTask(title) {

    const data = fs.readFileSync("Tasks.json", 'utf8')

    const tasks = JSON.parse(data)

    const task = {
        id: tasks.length + 1,
        title: title,
        completed: false,
    }

    tasks.push(task)
    const jsonData = JSON.stringify(tasks, null, 2);

    fs.writeFileSync("tasks.json", jsonData);

    console.log("✅ Task Added Successfully");
}

function listTasks() {

    const data = fs.readFileSync('tasks.json', 'utf8')

    const tasks = JSON.parse(data)

    console.log("\n========== TASK LIST ==========\n");

    if(tasks.length === 0){
        console.log("Not Found")
        return
    }

    tasks.forEach(task =>{
        console.log(`ID: ${task.id}`)
        console.log(`Title: ${task.title}`)
        console.log(`Completed: ${task.completed}`)
        console.log("------------------------------");

    })

    console.log("Task has been added")
}

function deleteTask() {
    console.log("Task has been Deleted")
}
module.exports = {
    addTask,
    listTasks,
    deleteTask
}