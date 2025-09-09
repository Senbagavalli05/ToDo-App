const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const listEl = document.getElementById('list');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function render(filter = 'all') {
  listEl.innerHTML = '';
  const filtered = tasks.filter(t => {
    if (filter === 'all') return true;
    if (filter === 'active') return !t.completed;
    return t.completed;
  });
  filtered.forEach((t, idx) => {
    const li = document.createElement('li');
    li.className = t.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${t.text}</span>
      <div>
        <button onclick="toggle(${idx})">${t.completed ? '↺' : '✔'}</button>
        <button onclick="removeTask(${idx})">✖</button>
      </div>
    `;
    listEl.appendChild(li);
  });
}

function addTask() {
  const text = input.value.trim();
  if (!text) return alert('Enter a task');
  tasks.push({ text, completed: false });
  input.value = '';
  save();
  render(getCurrentFilter());
}

function toggle(i) {
  tasks[i].completed = !tasks[i].completed;
  save();
  render(getCurrentFilter());
}

function removeTask(i) {
  tasks.splice(i,1);
  save();
  render(getCurrentFilter());
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', e => { if(e.key === 'Enter') addTask(); });

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render(btn.dataset.filter);
  });
});

function getCurrentFilter() {
  const active = document.querySelector('.filters button.active');
  return active ? active.dataset.filter : 'all';
}

// initial
filterButtons[0].classList.add('active');
render();
