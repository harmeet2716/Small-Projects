const inputBox = document.querySelector("#input-box");
const listcontainer = document.querySelector("#list-container");

function addTask() {
    if(inputBox.value === ''){
        alert("You must write Something!");
    }
    else{
        let li =document.createElement("li");
        li.innerText = inputBox.value;
        listcontainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}
listcontainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data", listcontainer.innerHTML);
}
function showTasks(){
    listcontainer.innerHTML = localStorage.getItem("data");
}
showTasks();