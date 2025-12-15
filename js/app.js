function addCollapse() {
  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  if (!title || !content) {
    alert('Заповніть усі поля');
    return;
  }

  fetch('php/data.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  })
  .then(() => {
    alert('Обʼєкт збережено');
    document.getElementById('title').value = '';
    document.getElementById('content').value = '';
  });
}

function loadCollapse() {
  fetch('php/data.php')
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById('collapse-container');
      if (!container) return;

      container.innerHTML = '';

      data.forEach(item => {
        const wrapper = document.createElement('div');
        wrapper.className = 'collapse-item';

        const btn = document.createElement('button');
        btn.className = 'collapse-header';
        btn.textContent = item.title;

        const content = document.createElement('div');
        content.className = 'collapse-content';
        content.textContent = item.content;

        btn.onclick = () => {
          content.style.display =
            content.style.display === 'none' ? 'block' : 'none';
        };

        wrapper.appendChild(btn);
        wrapper.appendChild(content);
        container.appendChild(wrapper);
      });
    });
}

if (document.getElementById('collapse-container')) {
  loadCollapse();
  setInterval(loadCollapse, 5000);
}
