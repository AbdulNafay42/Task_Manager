const fs = require("fs");

function readFile(){
    const data = fs.readFileSync("tasks.json", 'utf8')
    const tasks = JSON.parse(data)

    return tasks;
}

function addTask(title) {

    const tasks = readFile();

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

    const tasks = readFile();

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

function deleteTask(deleteID) {
    const tasks = readFile();


    const updatedTasks = tasks.filter(item => item.id !== deleteID);

    fs.writeFileSync(
        "tasks.json",
        JSON.stringify(updatedTasks, null, 2),
        "utf8"
    );

    console.log("Task has been deleted");
}

function updateTask(id, title) {
    const tasks = readFile();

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

    fs.writeFileSync('tasks.json', JSON.stringify(tasks), 'utf8')

    console.log("Task has been updated");
}

function completeTask(id) {
    const tasks = readFile();

    const task = tasks.find(task => task.id === id)

    if(!task){
      return console.log('please add a valid id')
    }
    task.completed = true
    fs.writeFileSync('tasks.json', JSON.stringify(tasks), 'utf8')

    console.log('Task Has been completed truee')
}

function toggleTask(id){
    const tasks = readFile();

    const task = tasks.find(task => task.id === id)
    if (!task) {
        return console.log('please add a valid id')
    }
    task.completed = !task.completed;
    fs.writeFileSync('tasks.json', JSON.stringify(tasks), 'utf8')
    console.log(task.completed,'---nafay' )

}
module.exports = {
    addTask,
    listTasks,
    deleteTask,
    updateTask,
    completeTask,
    toggleTask
}