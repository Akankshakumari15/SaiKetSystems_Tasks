   const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const filterBtns = document.querySelectorAll('.filter-btn');

    let todos = JSON.parse(localStorage.getItem('my-tasks')) || [];
    let currentFilter = 'all';

    // 1. Render function
    function renderTodos() {
        todoList.innerHTML = '';
        
        const filtered = todos.filter(t => {
            if (currentFilter === 'active') return !t.completed;
            if (currentFilter === 'completed') return t.completed;
            return true;
        });

        filtered.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
                <span>${todo.text}</span>
                <button class="btn-action edit-btn" onclick="editTodo(${index})">Edit</button>
                <button class="btn-action del-btn" onclick="deleteTodo(${index})">Delete</button>
            `;
            todoList.appendChild(li);
        });
        
        localStorage.setItem('my-tasks', JSON.stringify(todos));
    }

    // 2. Core Actions
    function addTodo() {
        const text = input.value.trim();
        if (text) {
            todos.push({ text, completed: false });
            input.value = '';
            renderTodos();
        }
    }

    function toggleComplete(index) {
        todos[index].completed = !todos[index].completed;
        renderTodos();
    }

    function deleteTodo(index) {
        todos.splice(index, 1);
        renderTodos();
    }

    function editTodo(index) {
        const newText = prompt("Edit your task:", todos[index].text);
        if (newText !== null && newText.trim() !== "") {
            todos[index].text = newText.trim();
            renderTodos();
        }
    }

    // 3. Event Listeners
    addBtn.addEventListener('click', addTodo);
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            renderTodos();
        });
    });

    // Initial load
    renderTodos();