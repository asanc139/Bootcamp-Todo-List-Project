// ---------------- STATE ----------------
let todos = [];

// ---------------- INIT ----------------
function init() {
  loadTodos();
  renderTodos();
  setupEventListeners();
}

document.addEventListener('DOMContentLoaded', init);

// ---------------- DOM SETUP ----------------
function setupEventListeners() {
  const form = document.querySelector('#todo-form');
  const list = document.querySelector('#todo-list');

  form.addEventListener('submit', handleAddTodo);

  // Event delegation (important)
  list.addEventListener('click', handleListClick);
  list.addEventListener('change', handleListChange);
}

// ---------------- ADD TODO ----------------
function handleAddTodo(e) {
  e.preventDefault();

  const input = document.querySelector('#todo-input');
  const text = input.value.trim();

  if (!validateInput(text)) return;

  const newTodo = {
    id: Date.now().toString(),
    text: text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);

  saveTodos();
  renderTodos();

  input.value = '';
}

// ---------------- VALIDATION ----------------
function validateInput(text) {
  if (text === '') {
    showError('Todo cannot be empty');
    return false;
  }

  if (text.length < 3) {
    showError('Todo must be at least 3 characters');
    return false;
  }

  clearError();
  return true;
}

// ---------------- RENDER ----------------
function renderTodos() {
  const list = document.querySelector('#todo-list');
  list.innerHTML = '';

  if (todos.length === 0) {
    list.innerHTML = '<li>No todos yet</li>';
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement('li');

    li.innerHTML = `
      <label>
        <input type="checkbox" data-id="${todo.id}" ${todo.completed ? 'checked' : ''}>
        <span class="${todo.completed ? 'completed' : ''}">
          ${todo.text}
        </span>
      </label>
      <button data-id="${todo.id}" class="delete-btn">Delete</button>
    `;

    list.appendChild(li);
  });
}

// ---------------- EVENT DELEGATION ----------------
function handleListClick(e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = e.target.dataset.id;
    deleteTodo(id);
  }
}

function handleListChange(e) {
  if (e.target.type === 'checkbox') {
    const id = e.target.dataset.id;
    toggleTodo(id);
  }
}

// ---------------- TOGGLE ----------------
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo,
  );

  saveTodos();
  renderTodos();
}

// ---------------- DELETE ----------------
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);

  saveTodos();
  renderTodos();
}

// ---------------- STORAGE ----------------
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function loadTodos() {
  const data = localStorage.getItem('todos');

  if (data) {
    todos = JSON.parse(data);
  }
}

// ---------------- ERROR HANDLING ----------------
function showError(message) {
  const error = document.querySelector('#error-message');
  error.textContent = message;
}

function clearError() {
  const error = document.querySelector('#error-message');
  error.textContent = '';
}
