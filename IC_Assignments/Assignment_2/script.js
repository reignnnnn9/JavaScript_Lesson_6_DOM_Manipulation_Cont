// References to index.html
const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');
const remainingTasksSpan = document.getElementById('remainingTasks');

let taskCounter = 0;    // Keep track of how many tasks we've created

// Handle form submission to add new tasks
taskForm.addEventListener('submit', addItem);
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') addItem(e);
})

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        taskForm.dispatchEvent(new Event('submit')); // Trigger form submission
    }
});

taskInput.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        this.value = '';
        this.blur();
    }
})

function addItem(e) {
    e.preventDefault();
    const taskText = taskInput.value.trim();    // Get and clean the input

    if (taskText) {
        taskCounter++;
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        taskItem.innerHTML = `
            <span class="task-text">${taskText}</span>
            <button class="remove-btn">Remove</button>
        `;
        taskList.appendChild(taskItem);
        taskInput.value = '';   // Clear the input
        updateStats();
    }
}

// Event Delegation - handle all task interactions through the 
taskList.addEventListener('click', function(e) {
    const taskItem = e.target.closest('.task-item');

    if (e.target.classList.contains('remove-btn')) {
        // Handle remove button clicks
        taskItem.remove();
        updateStats();
    } else if (e.target.classList.contains('task-text') || e.target === taskItem) {
        // Handle task completion toggling
        taskItem.classList.toggle('completed');  // Toggle the completed
        updateStats();
    }
})

function updateStats() {
    const allTasks = taskList.querySelectorAll('.task-item');
    const completedTasks = taskList.querySelectorAll('.task-item.completed');

    totalTasksSpan.textContent = allTasks.length;
    completedTasksSpan.textContent = completedTasks.length;
    remainingTasksSpan.textContent = allTasks.length - completedTasks.length;
}