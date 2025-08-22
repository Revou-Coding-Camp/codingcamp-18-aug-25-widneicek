let listTodo = [];

/// Validate Form Inputs
function validateForm() {
    /// DOM Form Elements
    const taskInput = document.getElementById("task-input");
    const dueDateInput = document.getElementById("due-date-input");

    if (taskInput.value === '' || dueDateInput.value === '') {
        alert("Please enter a task and due date.");
    } else {
        addTodo(taskInput.value, dueDateInput.value);
        // Clear input fields
        taskInput.value = '';
        dueDateInput.value = '';
    }
}

/// Add a new Todo
function addTodo(task, dueDate) {
    listTodo.push({
        task: task,
        dueDate: dueDate,
        completed: false // Add completed status
    });

    renderTodoList();
}

/// Render the Todo List based on filter
function renderTodoList() {
    const taskList = document.getElementById("task-list");
    const filterSelect = document.getElementById("filter-select");
    const filterValue = filterSelect.value;
    
    taskList.innerHTML = '';

    for (let i = 0; i < listTodo.length; i++) {
        // Skip completed tasks if filter is ongoing
        if (filterValue === 'ongoing' && listTodo[i].completed) {
            continue;
        }
        
        // Skip ongoing tasks if filter is completed
        if (filterValue === 'completed' && !listTodo[i].completed) {
            continue;
        }
        
        // Create list item with checkbox and task details
        const li = document.createElement('li');
        li.className = 'border-b py-2 flex items-center';
        
        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = listTodo[i].completed;
        checkbox.className = 'mr-2';
        checkbox.onclick = function() {
            toggleCompleted(i);
        };
        
        // Create task text
        const taskText = document.createElement('span');
        taskText.textContent = `${listTodo[i].task} - Due: ${listTodo[i].dueDate}`;
        if (listTodo[i].completed) {
            taskText.className = 'line-through text-gray-500';
        }
        
        // Add elements to list item
        li.appendChild(checkbox);
        li.appendChild(taskText);
        
        // Add list item to task list
        taskList.appendChild(li);
    }
}

/// Toggle completed status
function toggleCompleted(index) {
    listTodo[index].completed = !listTodo[index].completed;
    renderTodoList();
}

/// Filter tasks based on selection
function filterTasks() {
    renderTodoList();
}

/// Delete all Todos
function deleteAll() {
        listTodo = [];
        renderTodoList();
    }

// Initial render
renderTodoList();