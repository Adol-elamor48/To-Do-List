let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let tesksDiv = document.querySelector(".tasks");


//Empty Array to store the tasks
let arrayOfTasks = [];

//check if there is tasks in local storage
if (localStorage.getItem("tasks")) {
    arrayOfTasks = JSON.parse(localStorage.getItem("tasks"))
}

// Trigger Get Data From Local Storage Function
getDataFromLocalStorage();


//Add task
submit.onclick = function () {
    if (input.value != "") {
        addTaskToArray(input.value); //add task to array of tasks
        input.value = ""; //empty input field
    }
};

//click on task element
tesksDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("del")) {


        // remove task from local storage
        deleteTaskWith(e.target.parentElement.getAttribute("data-id"));
        //remove element freom page
        e.target.parentElement.remove();

    }
    //task element
    if (e.target.classList.contains("task")) {
        //toggle completed for the task
        toggleStatuesTaskWith(e.target.getAttribute("data-id"));
        // toggle Done class
        e.target.classList.toggle("done");
    }
})


//Add the task to array
function addTaskToArray(taskText) {
    // Task Data
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false,
    };

    // push task to array of tasks
    arrayOfTasks.push(task);
    // Add tasks to page
    addElementsToPageFrom(arrayOfTasks);

    //Add tasks to local storage
    addDataToloaclaStorageFrom(arrayOfTasks);
}





function addElementsToPageFrom(arrayOfTasks) {
    // Empty Tasks Div
    tesksDiv.innerHTML = "";
    arrayOfTasks.forEach((task) => {
        //create elemnet
        let div = document.createElement("div");
        // give classname for the element
        div.className = "task";

        //check if task is done
        if (task.completed) {
            div.className = "task done";
        }
        //give id to the element
        div.setAttribute("data-id", task.id);
        // create text in the div and put the title in it  
        div.appendChild(document.createTextNode(task.title));

        //create delete button
        let span = document.createElement("span");
        span.className = "del";
        span.appendChild(document.createTextNode("Delete"));
        // Append Button To Main Div
        div.appendChild(span);

        //add task div to tasks container
        tesksDiv.appendChild(div);
    });
};




//add to localstorage
function addDataToloaclaStorageFrom(arrayOfTasks) {
    window.localStorage.setItem("tasks", JSON.stringify(arrayOfTasks))
};




//get the elements from local storage 
function getDataFromLocalStorage() {
    //get the data in var
    let data = window.localStorage.getItem("tasks");
    if (data) {
        //if the var has value add it as json and add the the elements to the page
        let tasks = JSON.parse(data);
        addElementsToPageFrom(tasks)
    }
};


function deleteTaskWith(taskID) {

    //filter the element we deleted it from the array
    arrayOfTasks = arrayOfTasks.filter((task) => task.id != taskID)
    // pass the new array to the local storage
    addDataToloaclaStorageFrom(arrayOfTasks);

}
function toggleStatuesTaskWith(taskID) {

    for (let i = 0; i < arrayOfTasks.length; i++) {
        if (arrayOfTasks[i].id == taskID) {
            arrayOfTasks[i].completed == false ? (arrayOfTasks[i].completed == true) : (arrayOfTasks[i].completed == false);
        }
    }
    addDataToloaclaStorageFrom(arrayOfTasks);
}
