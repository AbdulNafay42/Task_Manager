const fs = require("fs");

function readTasks(){
    try {
        const data = fs.readFileSync("tasks.json", 'utf8')
        const tasks = JSON.parse(data)
        return tasks;
    } catch (error) {
        console.log(error)
        throw error
    }
}

function saveTasks(tasks){
    const jsonData = JSON.stringify(tasks, null, 2);
    
    fs.writeFileSync("tasks.json", jsonData);
}

function addTask(title) {

    const tasks = readTasks();

    const task = {
        id: tasks.length + 1,
        title: title,
        completed: false,
    }

    tasks.push(task)

    saveTasks(tasks)

    console.log("✅ Task Added Successfully");
}

function listTasks() {

    const tasks = readTasks();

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
}

function deleteTask(deleteID) {
    const tasks = readTasks();

    const updatedTasks = tasks.filter(item => item.id !== deleteID);

    saveTasks(updatedTasks)

    console.log("Task has been deleted");
}

function updateTask(id, title) {
    const tasks = readTasks();

    const task = tasks.find(task => task.id === id);

    if(!task) {
        console.log(`Task with ID ${id} not found.`);
        return;
    }
    if (!title || title.trim() === "") {
        console.log("Title cannot be empty.");
        return;
    }

    task.title = title;

    saveTasks(tasks)

    console.log("Task has been updated");
}

function completeTask(id) {
    const tasks = readTasks();

    const task = tasks.find(task => task.id === id)

    if(!task){
      return console.log('please add a valid id')
    }
    task.completed = true

    saveTasks(tasks)

    console.log('Task Has been completed truee')
}

function toggleTask(id){
    const tasks = readTasks();

    const task = tasks.find(task => task.id === id)
    if (!task) {
        return console.log('please add a valid id')
    }
    task.completed = !task.completed;

    saveTasks(tasks)
    console.log(`Task ${id} completed status: ${task.completed}`);

}
module.exports = {
    addTask,
    listTasks,
    deleteTask,
    updateTask,
    completeTask,
    toggleTask
}