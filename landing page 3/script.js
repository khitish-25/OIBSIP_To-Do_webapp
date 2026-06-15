let tasks = [];
let idCounter = 1;

const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const pendingList = document.getElementById('pendingList');
const completedList = document.getElementById('completedList');

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = input.value.trim();
  if (text === '') return;

  tasks.push({
    id: idCounter++,
    text: text,
    completed: false,
    createdAt: new Date().toLocaleString(),
    completedAt: null
  });

  input.value = '';
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}

function completeTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      task.completed = true;
      task.completedAt = new Date().toLocaleString();
    }
    return task;
  });
  render();
}

function undoTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      task.completed = false;
      task.completedAt = null;
    }
    return task;
  });
  render();
}

function editTask(id) {
  const task = tasks.find(function (t) {
    return t.id === id;
  });
  const newText = prompt('Edit task:', task.text);
  if (newText !== null && newText.trim() !== '') {
    task.text = newText.trim();
    render();
  }
}

function createTaskElement(task) {
  const div = document.createElement('div');
  div.className = 'task';

  const textDiv = document.createElement('div');
  textDiv.className = 'task-text';
  textDiv.textContent = task.text;

  const timeDiv = document.createElement('div');
  timeDiv.className = 'task-time';
  timeDiv.textContent = task.completed
    ? 'Added: ' + task.createdAt + ' | Completed: ' + task.completedAt
    : 'Added: ' + task.createdAt;

  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'task-actions';

  if (task.completed) {
    const undoBtn = document.createElement('button');
    undoBtn.className = 'undo-btn';
    undoBtn.textContent = 'Mark Pending';
    undoBtn.addEventListener('click', function () {
      undoTask(task.id);
    });
    actionsDiv.appendChild(undoBtn);
  } else {
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = 'Complete';
    completeBtn.addEventListener('click', function () {
      completeTask(task.id);
    });
    actionsDiv.appendChild(completeBtn);
  }

  const editBtn = document.createElement('button');
  editBtn.className = 'edit-btn';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', function () {
    editTask(task.id);
  });
  actionsDiv.appendChild(editBtn);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', function () {
    deleteTask(task.id);
  });
  actionsDiv.appendChild(deleteBtn);

  div.appendChild(textDiv);
  div.appendChild(timeDiv);
  div.appendChild(actionsDiv);

  return div;
}

function render() {
  pendingList.innerHTML = '';
  completedList.innerHTML = '';

  const pending = tasks.filter(function (t) {
    return !t.completed;
  });
  const completed = tasks.filter(function (t) {
    return t.completed;
  });

  if (pending.length === 0) {
    const msg = document.createElement('p');
    msg.className = 'empty-msg';
    msg.textContent = 'No pending tasks.';
    pendingList.appendChild(msg);
  } else {
    pending.forEach(function (task) {
      pendingList.appendChild(createTaskElement(task));
    });
  }

  if (completed.length === 0) {
    const msg = document.createElement('p');
    msg.className = 'empty-msg';
    msg.textContent = 'No completed tasks.';
    completedList.appendChild(msg);
  } else {
    completed.forEach(function (task) {
      completedList.appendChild(createTaskElement(task));
    });
  }
}

render();