const addTaskBtn = document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", function(){

    if(taskInput.value === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
        <h3>${taskInput.value}</h3>
        <p>${taskDate.value}</p>

        <div class="task-buttons">
            <button class="complete-btn">Complete</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(li);

    const completeBtn = li.querySelector(".complete-btn");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    completeBtn.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    editBtn.addEventListener("click", function(){

        const newTask = prompt("Edit your task", li.querySelector("h3").innerText);

        if(newTask !== null){
            li.querySelector("h3").innerText = newTask;
        }

    });

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    taskInput.value = "";
    taskDate.value = "";

});