// Todo List JavaScript - Beginner Friendly
let workTodos = [];
let churchTodos = [];
let workIdCounter = 1;
let churchIdCounter = 1;

// Custom lists management
let customLists = {};
let customListIdCounter = 1;
let maxCustomLists = 10;

// Load todos from localStorage when page loads
window.onload = function() {
    loadTodos();
};

// Add a new work todo
function addWorkTodo() {
    const input = document.getElementById('workInput');
    const todoText = input.value.trim();
    
    if (todoText === '') {
        alert('Please enter a work todo!');
        return;
    }
    
    // Create new work todo object
    const newTodo = {
        id: workIdCounter++,
        text: todoText,
        completed: false,
        createdAt: new Date().toLocaleString(),
        type: 'work'
    };
    
    // Add to work todos array
    workTodos.push(newTodo);
    
    // Clear input
    input.value = '';
    
    // Update display
    displayWorkTodos();
    updateCounts();
}

// Add a new church todo
function addChurchTodo() {
    const input = document.getElementById('churchInput');
    const todoText = input.value.trim();
    
    if (todoText === '') {
        alert('Please enter a church todo!');
        return;
    }
    
    // Create new church todo object
    const newTodo = {
        id: churchIdCounter++,
        text: todoText,
        completed: false,
        createdAt: new Date().toLocaleString(),
        type: 'church'
    };
    
    // Add to church todos array
    churchTodos.push(newTodo);
    
    // Clear input
    input.value = '';
    
    // Update display
    displayChurchTodos();
    updateCounts();
}

// Display work todos
function displayWorkTodos() {
    const todoList = document.getElementById('workTodoList');
    todoList.innerHTML = '';
    
    if (workTodos.length === 0) {
        todoList.innerHTML = '<p class="text-center text-gray-500 py-8">No work todos yet. Add one above!</p>';
        return;
    }
    
    workTodos.forEach(todo => {
        const todoElement = createTodoElement(todo, 'work');
        todoList.appendChild(todoElement);
    });
}

// Display church todos
function displayChurchTodos() {
    const todoList = document.getElementById('churchTodoList');
    todoList.innerHTML = '';
    
    if (churchTodos.length === 0) {
        todoList.innerHTML = '<p class="text-center text-gray-500 py-8">No church todos yet. Add one above!</p>';
        return;
    }
    
    churchTodos.forEach(todo => {
        const todoElement = createTodoElement(todo, 'church');
        todoList.appendChild(todoElement);
    });
}

// Create a single todo element
function createTodoElement(todo, type) {
    const div = document.createElement('div');
    div.className = 'todo-item p-4 border border-gray-200 rounded-lg flex items-center justify-between';
    div.id = `${type}-todo-${todo.id}`;
    
    const buttonColor = type === 'work' ? 'blue' : 'green';
    
    div.innerHTML = `
        <div class="flex items-center gap-3">
            <input 
                type="checkbox" 
                ${todo.completed ? 'checked' : ''} 
                onchange="toggleTodo(${todo.id}, '${type}')"
                class="w-5 h-5"
            >
            <span class="${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'} flex-1">
                ${todo.text}
            </span>
        </div>
        <div class="flex gap-2">
            <button 
                onclick="editTodo(${todo.id}, '${type}')" 
                class="btn bg-yellow-500 text-white px-3 py-1 text-sm hover:bg-yellow-600"
            >
                Edit
            </button>
            <button 
                onclick="deleteTodo(${todo.id}, '${type}')" 
                class="btn bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600"
            >
                Delete
            </button>
        </div>
    `;
    
    return div;
}

// Toggle todo completion
function toggleTodo(id, type) {
    let todo;
    if (type === 'work') {
        todo = workTodos.find(t => t.id === id);
    } else {
        todo = churchTodos.find(t => t.id === id);
    }
    
    if (todo) {
        todo.completed = !todo.completed;
        if (type === 'work') {
            displayWorkTodos();
        } else {
            displayChurchTodos();
        }
        updateCounts();
    }
}

// Delete a todo
function deleteTodo(id, type) {
    if (confirm('Are you sure you want to delete this todo?')) {
        if (type === 'work') {
            workTodos = workTodos.filter(t => t.id !== id);
            displayWorkTodos();
        } else {
            churchTodos = churchTodos.filter(t => t.id !== id);
            displayChurchTodos();
        }
        updateCounts();
    }
}

// Edit a todo
function editTodo(id, type) {
    let todo;
    if (type === 'work') {
        todo = workTodos.find(t => t.id === id);
    } else {
        todo = churchTodos.find(t => t.id === id);
    }
    
    if (!todo) return;
    
    const newText = prompt('Edit your todo:', todo.text);
    if (newText !== null && newText.trim() !== '') {
        todo.text = newText.trim();
        if (type === 'work') {
            displayWorkTodos();
        } else {
            displayChurchTodos();
        }
    }
}

// Update todo counts
function updateCounts() {
    const workCount = workTodos.length;
    const workCompletedCount = workTodos.filter(t => t.completed).length;
    const churchCount = churchTodos.length;
    const churchCompletedCount = churchTodos.filter(t => t.completed).length;
    
    // Calculate custom lists counts
    let customCount = 0;
    Object.values(customLists).forEach(list => {
        customCount += list.todos.length;
    });
    
    const totalCount = workCount + churchCount + customCount;
    
    document.getElementById('workCount').textContent = `${workCount} (${workCompletedCount} completed)`;
    document.getElementById('churchCount').textContent = `${churchCount} (${churchCompletedCount} completed)`;
    document.getElementById('totalCount').textContent = totalCount;
}

// Save todos to localStorage
function saveTodos() {
    try {
        localStorage.setItem('workTodos', JSON.stringify(workTodos));
        localStorage.setItem('churchTodos', JSON.stringify(churchTodos));
        localStorage.setItem('customLists', JSON.stringify(customLists));
        localStorage.setItem('workIdCounter', workIdCounter.toString());
        localStorage.setItem('churchIdCounter', churchIdCounter.toString());
        localStorage.setItem('customListIdCounter', customListIdCounter.toString());
        alert('All todos saved successfully!');
    } catch (error) {
        alert('Error saving todos: ' + error.message);
    }
}

// Load todos from localStorage
function loadTodos() {
    try {
        const savedWorkTodos = localStorage.getItem('workTodos');
        const savedChurchTodos = localStorage.getItem('churchTodos');
        const savedCustomLists = localStorage.getItem('customLists');
        const savedWorkCounter = localStorage.getItem('workIdCounter');
        const savedChurchCounter = localStorage.getItem('churchIdCounter');
        const savedCustomListCounter = localStorage.getItem('customListIdCounter');
        
        if (savedWorkTodos) {
            workTodos = JSON.parse(savedWorkTodos);
        }
        
        if (savedChurchTodos) {
            churchTodos = JSON.parse(savedChurchTodos);
        }
        
        if (savedCustomLists) {
            customLists = JSON.parse(savedCustomLists);
        }
        
        if (savedWorkCounter) {
            workIdCounter = parseInt(savedWorkCounter);
        }
        
        if (savedChurchCounter) {
            churchIdCounter = parseInt(savedChurchCounter);
        }
        
        if (savedCustomListCounter) {
            customListIdCounter = parseInt(savedCustomListCounter);
        }
        
        displayWorkTodos();
        displayChurchTodos();
        
        // Recreate custom lists
        Object.keys(customLists).forEach(listName => {
            createCustomListElement(listName);
        });
        
        updateCounts();
    } catch (error) {
        alert('Error loading todos: ' + error.message);
    }
}

// Clear all todos
function clearAll() {
    if (confirm('Are you sure you want to clear all todos?')) {
        workTodos = [];
        churchTodos = [];
        customLists = {};
        
        // Clear custom lists from DOM
        const customContainer = document.getElementById('customListsGrid');
        customContainer.innerHTML = '';
        
        displayWorkTodos();
        displayChurchTodos();
        updateCounts();
    }
}

// Clear only work todos
function clearWorkTodos() {
    if (confirm('Are you sure you want to clear all work todos?')) {
        workTodos = [];
        displayWorkTodos();
        updateCounts();
    }
}

// Clear only church todos
function clearChurchTodos() {
    if (confirm('Are you sure you want to clear all church todos?')) {
        churchTodos = [];
        displayChurchTodos();
        updateCounts();
    }
}

// Take screenshot functionality
function takeScreenshot() {
    // Check if html2canvas is available
    if (typeof html2canvas === 'undefined') {
        alert('Screenshot feature is loading. Please try again in a moment.');
        return;
    }
    
    // Show loading message
    const originalText = document.querySelector('button[onclick="takeScreenshot()"]').textContent;
    const button = document.querySelector('button[onclick="takeScreenshot()"]');
    button.textContent = 'Capturing...';
    button.disabled = true;
    
    // Capture the todo container
    const todoContainer = document.querySelector('.todo-container');
    
    html2canvas(todoContainer, {
        backgroundColor: null,
        scale: 2, // Higher quality
        useCORS: true,
        allowTaint: true,
        logging: false
    }).then(canvas => {
        // Convert canvas to JPG
        const imgData = canvas.toDataURL('image/jpeg', 0.9);
        
        // Create download link
        const link = document.createElement('a');
        link.href = imgData;
        link.download = `oliver-todos-${new Date().toISOString().split('T')[0]}.jpg`;
        link.click();
        
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
        
        alert('Screenshot saved as JPG!');
    }).catch(error => {
        console.error('Screenshot error:', error);
        alert('Error taking screenshot. Please try again.');
        
        // Reset button
        button.textContent = originalText;
        button.disabled = false;
    });
}

// Create new custom list
function createNewList() {
    const input = document.getElementById('newListName');
    const listName = input.value.trim();
    
    if (listName === '') {
        alert('Please enter a list name!');
        return;
    }
    
    // Check if list name already exists
    if (customLists[listName]) {
        alert('A list with this name already exists! Please choose a different name.');
        return;
    }
    
    // Check maximum limit
    if (Object.keys(customLists).length >= maxCustomLists) {
        alert(`Maximum ${maxCustomLists} custom lists allowed!`);
        return;
    }
    
    // Create new custom list
    const listId = customListIdCounter++;
    customLists[listName] = {
        id: listId,
        name: listName,
        todos: [],
        idCounter: 1
    };
    
    // Clear input
    input.value = '';
    
    // Create and display the new list
    createCustomListElement(listName);
    updateCounts();
}

// Create custom list element
function createCustomListElement(listName) {
    const container = document.getElementById('customListsGrid');
    const listData = customLists[listName];
    
    const listDiv = document.createElement('div');
    listDiv.className = 'bg-purple-50 p-6 rounded-lg';
    listDiv.id = `custom-list-${listData.id}`;
    
    listDiv.innerHTML = `
        <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold text-purple-800">${listName}</h2>
            <button 
                onclick="deleteCustomList('${listName}')" 
                class="btn bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600"
            >
                Delete List
            </button>
        </div>
        
        <!-- Add Todo Form -->
        <div class="mb-4">
            <div class="flex gap-2 mb-4">
                <input 
                    type="text" 
                    id="customInput-${listData.id}" 
                    placeholder="Enter ${listName} todo..." 
                    class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                <button 
                    onclick="addCustomTodo('${listName}')" 
                    class="btn bg-purple-500 text-white px-4 py-3 hover:bg-purple-600"
                >
                    Add
                </button>
            </div>
        </div>
        
        <!-- Todo List -->
        <div id="customTodoList-${listData.id}" class="space-y-2 max-h-80 overflow-y-auto">
            <!-- Custom todos will be added here -->
        </div>
        
        <!-- Stats and Clear Button -->
        <div class="mt-4 text-center text-purple-600 text-sm">
            <span id="customCount-${listData.id}">0</span> ${listName} todos
            <button 
                onclick="clearCustomTodos('${listName}')" 
                class="btn bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600 ml-4"
            >
                Clear ${listName}
            </button>
        </div>
    `;
    
    container.appendChild(listDiv);
    displayCustomTodos(listName);
}

// Add custom todo
function addCustomTodo(listName) {
    const listData = customLists[listName];
    const input = document.getElementById(`customInput-${listData.id}`);
    const todoText = input.value.trim();
    
    if (todoText === '') {
        alert(`Please enter a ${listName} todo!`);
        return;
    }
    
    const newTodo = {
        id: listData.idCounter++,
        text: todoText,
        completed: false,
        createdAt: new Date().toLocaleString(),
        type: 'custom',
        listName: listName
    };
    
    listData.todos.push(newTodo);
    input.value = '';
    
    displayCustomTodos(listName);
    updateCounts();
}

// Display custom todos
function displayCustomTodos(listName) {
    const listData = customLists[listName];
    const todoList = document.getElementById(`customTodoList-${listData.id}`);
    todoList.innerHTML = '';
    
    if (listData.todos.length === 0) {
        todoList.innerHTML = `<p class="text-center text-gray-500 py-8">No ${listName} todos yet. Add one above!</p>`;
        return;
    }
    
    listData.todos.forEach(todo => {
        const todoElement = createCustomTodoElement(todo, listName);
        todoList.appendChild(todoElement);
    });
    
    // Update count
    const count = listData.todos.length;
    const completedCount = listData.todos.filter(t => t.completed).length;
    document.getElementById(`customCount-${listData.id}`).textContent = `${count} (${completedCount} completed)`;
}

// Create custom todo element
function createCustomTodoElement(todo, listName) {
    const listData = customLists[listName];
    const div = document.createElement('div');
    div.className = 'todo-item p-4 border border-gray-200 rounded-lg flex items-center justify-between';
    div.id = `custom-todo-${listData.id}-${todo.id}`;
    
    div.innerHTML = `
        <div class="flex items-center gap-3">
            <input 
                type="checkbox" 
                ${todo.completed ? 'checked' : ''} 
                onchange="toggleCustomTodo(${todo.id}, '${listName}')"
                class="w-5 h-5"
            >
            <span class="${todo.completed ? 'line-through text-gray-500' : 'text-gray-800'} flex-1">
                ${todo.text}
            </span>
        </div>
        <div class="flex gap-2">
            <button 
                onclick="editCustomTodo(${todo.id}, '${listName}')" 
                class="btn bg-yellow-500 text-white px-3 py-1 text-sm hover:bg-yellow-600"
            >
                Edit
            </button>
            <button 
                onclick="deleteCustomTodo(${todo.id}, '${listName}')" 
                class="btn bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600"
            >
                Delete
            </button>
        </div>
    `;
    
    return div;
}

// Toggle custom todo
function toggleCustomTodo(id, listName) {
    const listData = customLists[listName];
    const todo = listData.todos.find(t => t.id === id);
    
    if (todo) {
        todo.completed = !todo.completed;
        displayCustomTodos(listName);
        updateCounts();
    }
}

// Delete custom todo
function deleteCustomTodo(id, listName) {
    if (confirm('Are you sure you want to delete this todo?')) {
        const listData = customLists[listName];
        listData.todos = listData.todos.filter(t => t.id !== id);
        displayCustomTodos(listName);
        updateCounts();
    }
}

// Edit custom todo
function editCustomTodo(id, listName) {
    const listData = customLists[listName];
    const todo = listData.todos.find(t => t.id === id);
    
    if (!todo) return;
    
    const newText = prompt('Edit your todo:', todo.text);
    if (newText !== null && newText.trim() !== '') {
        todo.text = newText.trim();
        displayCustomTodos(listName);
    }
}

// Clear custom todos
function clearCustomTodos(listName) {
    if (confirm(`Are you sure you want to clear all ${listName} todos?`)) {
        const listData = customLists[listName];
        listData.todos = [];
        displayCustomTodos(listName);
        updateCounts();
    }
}

// Delete custom list
function deleteCustomList(listName) {
    if (confirm(`Are you sure you want to delete the entire "${listName}" list?`)) {
        const listData = customLists[listName];
        delete customLists[listName];
        const listElement = document.getElementById(`custom-list-${listData.id}`);
        if (listElement) {
            listElement.remove();
        }
        updateCounts();
    }
}

// Add keyboard support
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        if (event.target.id === 'workInput') {
            addWorkTodo();
        } else if (event.target.id === 'churchInput') {
            addChurchTodo();
        } else if (event.target.id.startsWith('customInput-')) {
            const listName = event.target.getAttribute('data-list-name');
            if (listName) {
                addCustomTodo(listName);
            }
        }
    }
});
