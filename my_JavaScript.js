
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const completedTasksCountSpan = document.getElementById('completed-tasks-count');
const totalTasksCountSpan = document.getElementById('total-tasks-count');
const progressBar = document.getElementById('progress-bar');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span>${task.text}</span>
            <div class="task-actions">
                <button data-action="delete" data-index="${index}">Delete</button>
            </div>
        `;
        if (task.completed) {
            li.classList.add('completed');
            }
          
        taskList.appendChild(li);
    });
    updateProgress();
}

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        tasks.push({ text: taskText, completed: false });
        taskInput.value = '';
        saveTasks();
        renderTasks();
    }
}

function toggleTaskCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function updateProgress() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;

    totalTasksCountSpan.textContent = totalTasks;
    completedTasksCountSpan.textContent = completedTasks;

    const progressPercentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
    progressBar.style.width = `${progressPercentage}%`;
}

addTaskBtn.addEventListener('click', addTask);

taskList.addEventListener('click', (event) => {
    const target = event.target;
    const index = target.dataset.index;

    if (target.type === 'checkbox') {
        toggleTaskCompletion(index);
    } else if (target.dataset.action === 'delete') {
        deleteTask(index);
    }
});

renderTasks();
    