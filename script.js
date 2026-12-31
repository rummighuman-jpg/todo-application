console.log("JavaScript connected successfully!");
const taskTitle = document.getElementById("task-title");

console.log(taskTitle);
console.log(taskTitle.value);
const addTaskBtn = document.querySelector("form button");

console.log(addTaskBtn);
addTaskBtn.addEventListener("click", function() {
    const title = taskTitle.value;
    const date = dueDate.value;
    const taskPriority = priority.value;
if (title === "" || date === "") {
    alert("Please fill all fields!");
    return;
}
const li = document.createElement("li");
li.classList.add("task-item");
const h3 = document.createElement("h3");

h3.textContent = title;

li.appendChild(h3);
const datePara = document.createElement("p");

datePara.textContent = "Due Date: " + date;

li.appendChild(datePara);
const priorityPara = document.createElement("p");

priorityPara.textContent = "Priority: " + taskPriority;

li.appendChild(priorityPara);
const statusPara = document.createElement("p");
statusPara.classList.add("task-status");
statusPara.textContent = "Status: Active";

li.appendChild(statusPara);
const completeBtn = document.createElement("button");

completeBtn.textContent = "Complete";
completeBtn.classList.add("complete-btn");

li.appendChild(completeBtn);
const deleteBtn = document.createElement("button");

deleteBtn.textContent = "Delete";
deleteBtn.classList.add("delete-btn");

li.appendChild(deleteBtn);
taskList.appendChild(li);
deleteBtn.addEventListener("click", function() {
    li.remove();
});
completeBtn.addEventListener("click", function() {
    statusPara.textContent = "Status: Completed";
    statusPara.classList.add("task-status");
    completeBtn.textContent = "Completed";
});

console.log(title, date, taskPriority);
    console.log("Add Task button clicked!");
});
const dueDate = document.getElementById("due-date");

const priority = document.getElementById("priority");
const taskList = document.querySelector("ul");

console.log(taskList);
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const filter = button.dataset.filter;
        const tasks = taskList.children;

        for (let task of tasks) {
            const status = task.querySelector(".task-status").textContent;
            console.log(status);
            if (filter === "all") {
    task.style.display = "";
}
else if (filter === "active" && status === "Status: Active") {
    task.style.display = "";
}
else if (filter === "completed" && status === "Status: Completed") {
    task.style.display = "";
}
else {
    task.style.display = "none";
}
        }

        console.log(filter);
        console.log(tasks);

    });
});
