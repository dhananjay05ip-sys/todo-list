// Select Dom Elements
const input = document.getElementById('todo-input')
const addBtn = document.getElementById('add-btn')
const list = document.getElementById('todo-list')

// Try to load saved todos from localStorage (if any)
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos() {
    // Save current todos array to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

// Create a DOM node for a todo object and append it to the list
function createTodoNode(todo, index) {
    const li = document.createElement('li');

    // checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;
    checkbox.addEventListener("change", () => {
        todo.completed = checkbox.checked;

        // TODO: Visual feedback: strike-through when completed
        textSpan.style.textDecoration = todo.completed ? 'line-through' : "";
        saveTodos();
    })

    // Text of the todo
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.style.margin = '0 8px';
    if (todo.completed) {
        textSpan.style.textDecoration = 'line-through';
    }

    // Function to handle editing
    function startEditing() {
        const inputField = document.createElement("input");
        inputField.type = "text";
        inputField.value = todo.text;
        inputField.className = "edit-input";

        // Hide the span and show input
        textSpan.style.display = "none";
        li.insertBefore(inputField, editBtn);
        inputField.focus();

        function saveEdit() {
            const newText = inputField.value.trim();
            if (newText !== "") {
                todo.text = newText;
                textSpan.textContent = newText;
                saveTodos();
            }
            textSpan.style.display = "";
            inputField.remove();
        }

        // Save on enter
        inputField.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                saveEdit();
            } else if (e.key === "Escape") {
                textSpan.style.display = "";
                inputField.remove();
            }
        });

        // Save on blur (clicking outside)
        inputField.addEventListener("blur", saveEdit);
    }

    // Edit Todo Button
    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.style.marginRight = '8px';
    editBtn.addEventListener('click', startEditing);

    // Delete Todo Button 
    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete";
    delBtn.addEventListener('click', () => {
        todos.splice(index, 1);
        render();
        saveTodos();
    })

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    return li
}

// Render the whole todo list from todos array
function render() {
    list.innerHTML = '';

    // Recreate each item
    todos.forEach((todo, index) => {
        const node = createTodoNode(todo, index);
        list.appendChild(node)
    });
}

function addTodo() {
    const text = input.value.trim();
    if (!text) {
        return
    }

    // Push a new todo object
    todos.push({ text: text, completed: false });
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