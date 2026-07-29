function welcome(){
    console.log("Welcome To Task Manager")
}
function addTask(){
    console.log("Task has been added")
}
function listTasks(){
    console.log("Task has been Listed")
}
function deleteTask(){
    console.log("Task has been Deleted")
}
module.exports = { 
    welcome,
    addTask,
    listTasks,
    deleteTask
}