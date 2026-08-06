const ROLE_AVATARS = { '学生': '👨‍🎓', '教师': '👩‍🏫', '访客': '💬', '管理员': '🔧' };

document.addEventListener('DOMContentLoaded', () => {
  renderMessages();
  renderHotCourses();
  document.getElementById('message-form').addEventListener('submit', handleSubmit);
});

function renderMessages() {
  const list = document.getElementById('message-list');
  const messages = getMessages();

  list.innerHTML = messages.map(msg => `
    <article class="message-card" data-id="${msg.id}">
      <div class="message-header">
        <span class="message-avatar">${msg.avatar || ROLE_AVATARS[msg.role] || '💬'}</span>
        <span class="message-author">${escapeHtml(msg.author)}</span>
        <span class="message-role">${escapeHtml(msg.role)}</span>
        <span class="message-time">${msg.time}</span>
      </div>
      <div class="message-content">${escapeHtml(msg.content)}</div>
      <div class="message-actions">
        <button class="like-btn" onclick="handleLike(${msg.id})">
          ❤️ ${msg.likes || 0}
        </button>
      </div>
    </article>
  `).join('');
}

function renderHotCourses() {
  const ul = document.getElementById('hot-courses');
  ul.innerHTML = COURSES.map(c => `
    <li><a href="course.html?id=${c.id}">${c.cover} ${c.title}</a></li>
  `).join('');
}

function handleSubmit(e) {
  e.preventDefault();
  const author = document.getElementById('msg-author').value.trim();
  const role = document.getElementById('msg-role').value;
  const content = document.getElementById('msg-content').value.trim();

  if (!author || !content) return;

  addMessage({
    author,
    role,
    avatar: ROLE_AVATARS[role],
    content
  });

  document.getElementById('msg-content').value = '';
  renderMessages();
}

function handleLike(id) {
  likeMessage(id);
  renderMessages();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
