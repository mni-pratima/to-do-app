const taskinput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const tasklist = document.querySelector("#taskList");

function addTask(){   
let task = taskinput.value;
if(task === ""){
    alert("please enter your task");
    return;
}
let li = document.createElement("li"); 

let checkbox = document.createElement("input");
checkbox.type = "checkbox";
let span = document.createElement("span");
span.textContent = task;
checkbox.addEventListener("change",function() {
 if(checkbox.checked){
    span.style.textDecoration = "line-through";
    span.style.color = "gray";
 }else{
    span.style.textDecoration = "none";
    span.style.color = "black";
 }
});

let dltBtn = document.createElement("button");
dltBtn.textContent = "❌";
dltBtn.addEventListener("click",function() {
    li.remove();
});

li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(dltBtn);

tasklist.appendChild(li);
taskinput.value = "";

}

addBtn.addEventListener("click",addTask);