document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('courses-grid');
  if (!grid) return;

  grid.innerHTML = COURSES.map(course => `
    <article class="course-card" onclick="location.href='course.html?id=${course.id}'">
      <div class="course-cover"><span>${course.cover}</span></div>
      <div class="course-body">
        <div class="course-tags">
          ${course.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <h3>${course.title}</h3>
        <p class="course-subtitle">${course.subtitle}</p>
        <div class="course-meta">
          <span>🎓 ${course.grades}</span>
          <span>⏱ ${course.duration.split('（')[0]}</span>
        </div>
      </div>
    </article>
  `).join('');
});
