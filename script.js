function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') {
    alert('Please enter a task.');
    return;
  }

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;
  span.onclick = () => span.classList.toggle('completed');

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Delete';
  removeBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(removeBtn);

  document.getElementById('taskList').appendChild(li);
  input.value = '';
}