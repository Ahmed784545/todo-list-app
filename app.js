// Select DOM Elements
var input = document.getElementById("todo-input")
var addBtn = document.getElementById("add-btn")
var list = document.getElementById("todo-list")

// Try to load saved todos from localStorage (if any)
var saved = localStorage.getItem('todos');
var todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    // Save current todos array to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a dom node for a todo object and append it to the list
function createTodoNode(todo, index) {
    var li = document.createElement('li');

    // checkbox to toggle completion
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        // TODO: Visual feedback: strike-through when completed
        textSpan.style.textDecoration = todo.completed ? 'line-through' : "";
        saveTodos();
    })

    // Text of the todo
    var textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }

    // Add double click event listener to edit todo
    textSpan.addEventListener("dblclick", () => {
        var newText = prompt("Edit todo", todo.text);
        if (newText !== null) {
            todo.text = newText.trim()
            textSpan.textContent = todo.text;
            saveTodos();
        }
    })

    // Delete Todo Button
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(delBtn);
    return li

}

// Render the whole todo list from todos array
function render() {
    list.innerHTML = '';

    // Recreate each item
    todos.forEach((todo, index) => {
        var node = createTodoNode(todo, index);

        list.appendChild(node);
    });
}

function addTodo() {
    var text = input.value.trim();
    if (!text) {
        return
    }

    // Push a new todo object
    todos.push({ text, completed: false });
    input.value = '';
    render()
    saveTodos()
}

addBtn.addEventListener("click", addTodo);
input.addEventListener('keydown', (e) => {
    if (e.key == 'Enter') {
        addTodo();
    }
})
render();