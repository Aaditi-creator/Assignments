// const Task = document.getElementById("task")

function addtask()
{
    let input = document.getElementById("taskInput");
    
    let task = input.value

    if (task == "")
        {
            alert("Please enter a task");
            return
        }    

    let div = document.createElement("div")
    div.className = "task";

    let content = document.createElement("div");
    content.className = "task-content";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");

    span.innerText = task;

     checkbox.onchange = function() {

        if (checkbox.checked) {
            div.classList.add("completed");
        }
        else {
            div.classList.remove("completed");
        }

        updateCount();
    };

     content.appendChild(checkbox);

    content.appendChild(span);

// button created
    let btn = document.createElement("button")

        btn.innerHTML="🗑️";

        btn.style.color = "red";

        btn.style.fontSize = "20px";

        btn.onclick = function()
        {
            div.remove()
            updateCount();
        }

        div.appendChild(btn)
        div.appendChild(content);

     document.getElementById("taskList").appendChild(div);

     input.value = "";
    updateCount();
}

function updateCount() {

    let total = document.querySelectorAll(".task").length;

    let completed = document.querySelectorAll(".task input:checked").length;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;
}