let todos = [];
function addTodo() {
    const input = document.getElementById("todo-input");
    const task = input.value.trim();

    if (task !== "") {
        todos.push(task);
        input.value = "";
        renderTodos();
    }
}

function renderTodos() {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    todos.forEach((todo, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${todo}</span>
            <div>
                <button class="edit" onclick="editTodo(${index})">Edit</button>
                <button onclick="deleteTodo(${index})">Delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function editTodo(index) {
    const newTask = prompt("Edit your task:", todos[index]);
    if (newTask !== null && newTask.trim() !== "") {
        todos[index] = newTask.trim();
        renderTodos();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}
