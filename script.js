const addText = document.getElementById("add-text")
const todoList = document.getElementById("todo-list")
const msg = document.getElementById("msg")
const count = document.getElementById("count")
function addTask(){
    if (addText.value === '') {
        alert("Please enter your task!");
        return;
    } else {
        let li = document.createElement('li');
        li.innerHTML = addText.value;
        todoList.appendChild(li);

        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span);
    }
    addText.value = '';
    saveData();
    updateUI()
}

todoList.addEventListener('click', (e)=> {
    if(e.target.tagName === 'LI'){
        e.target.classList.toggle('checked')
        saveData();
    }
    else if(e.target.tagName === 'SPAN'){
        e.target.parentElement.remove()
        saveData();
        updateUI()
    }
}, false)

function saveData() {
    localStorage.setItem('data', todoList.innerHTML);
}

function showTask() {
        const data = localStorage.getItem('data');
        if (data) {
            todoList.innerHTML = data;
        }
        updateUI();
    }


function updateUI() {
    const tasks = todoList.querySelectorAll('li');
    count.innerHTML = "Total Tasks: "+ tasks.length;
    msg.style.display = tasks.length === 0 ? "block" : "none";
}

function clearAll() {
    todoList.innerHTML = "";
    saveData()
    updateUI()
}

showTask();
