document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const course = getCourseById(id);
  const main = document.getElementById('course-main');

  if (!course) {
    main.innerHTML = `
      <div class="not-found">
        <h2>404</h2>
        <p>未找到该课程，请从课程库重新选择。</p>
        <a href="index.html#courses" class="btn btn-primary">返回课程库</a>
      </div>
    `;
    document.title = '课程未找到';
    return;
  }

  document.title = `${course.title} - 全重实验室项目式学习`;

  main.innerHTML = `
    <nav class="breadcrumb">
      <a href="index.html">首页</a> / <a href="index.html#courses">课程库</a> / ${course.title}
    </nav>

    <section class="course-hero">
      <div class="course-hero-inner">
        <div class="course-hero-icon">${course.cover}</div>
        <div class="course-hero-info">
          <div class="course-tags" style="margin-bottom:0.75rem">
            ${course.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <h1>${course.title}</h1>
          <p class="subtitle">${course.subtitle}</p>
          <div class="info-chips">
            <span class="chip">🎓 适用学段：${course.grades}</span>
            <span class="chip">⏱ 课时安排：${course.duration}</span>
            <span class="chip">📦 材料 ${course.materials.length} 项</span>
          </div>
          <p>${course.summary}</p>
        </div>
      </div>
    </section>

    <div class="tab-bar" role="tablist">
      <button class="tab-btn active" data-tab="overview">课程概览</button>
      <button class="tab-btn" data-tab="student">学生项目空间</button>
      <button class="tab-btn" data-tab="teacher">教师资源区</button>
    </div>

    <!-- 课程概览 -->
    <div class="tab-panel active" id="tab-overview">
      <div class="card-grid">
        <div class="card">
          <h3>🎯 学习目标</h3>
          <ul class="check-list">
            ${course.objectives.map(o => `<li>${o}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <h3>📅 课时安排</h3>
          <div class="timeline">
            ${course.schedule.map(s => `
              <div class="timeline-item done">
                <div class="date">第 ${s.week} 周</div>
                <div class="title">${s.title}</div>
                <div class="desc">${s.content}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      <div class="card" style="margin-top:1rem">
        <h3>📦 材料清单</h3>
        <table class="data-table">
          <thead>
            <tr><th>材料名称</th><th>数量</th><th>备注</th></tr>
          </thead>
          <tbody>
            ${course.materials.map(m => `
              <tr>
                <td>${m.name}</td>
                <td>${m.qty}</td>
                <td>${m.note || '—'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 学生项目空间 -->
    <div class="tab-panel" id="tab-student">
      <div class="section-header">
        <h2>👥 小组分工</h2>
        <p>各小组角色分配与成员信息</p>
      </div>
      <div class="card-grid">
        ${course.studentSpace.groups.map(g => `
          <div class="group-card">
            <div class="group-name">🚀 ${g.name}</div>
            <ul class="member-list">
              ${g.members.map((m, i) => `
                <li>
                  <span>${m}</span>
                  <span class="role-badge">${g.roles[i]}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <div class="section-header" style="margin-top:2rem">
        <h2>📍 项目里程碑</h2>
        <p>跟踪项目进度与关键节点</p>
      </div>
      <div class="card">
        <div class="timeline">
          ${course.studentSpace.milestones.map(ms => `
            <div class="timeline-item ${ms.status}">
              <div class="date">${ms.date}</div>
              <div class="title">${ms.title}</div>
              <div class="desc">${ms.desc}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="section-header" style="margin-top:2rem">
        <h2>📝 过程记录</h2>
        <p>小组实验日志与进展记录</p>
      </div>
      <div class="card">
        ${course.studentSpace.records.map(r => `
          <div class="record-item">
            <div class="record-meta">
              <span class="author">${r.author}</span>
              <span>${r.date}</span>
            </div>
            <p>${r.content}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 教师资源区 -->
    <div class="tab-panel" id="tab-teacher">
      <div class="card-grid">
        <div class="card">
          <h3>📄 教案下载</h3>
          ${course.teacherResources.lessonPlans.map(lp => `
            <div class="resource-item">
              <div class="resource-info">
                <span class="file-icon">${lp.format}</span>
                <div>
                  <div>${lp.title}</div>
                  <small style="color:var(--text-muted)">${lp.size}</small>
                </div>
              </div>
              <button class="btn btn-sm btn-secondary" onclick="alert('演示站点：${lp.title} 下载功能待接入')">下载</button>
            </div>
          `).join('')}
        </div>
        <div class="card">
          <h3>🔧 设备清单</h3>
          <table class="data-table">
            <thead>
              <tr><th>设备名称</th><th>数量</th><th>状态</th></tr>
            </thead>
            <tbody>
              ${course.teacherResources.equipment.map(e => `
                <tr>
                  <td>${e.name}</td>
                  <td>${e.qty}</td>
                  <td><span class="status-dot"></span> ${e.status}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="card" style="margin-top:1rem">
        <h3>📊 评价量表</h3>
        <div class="card-grid">
          ${course.teacherResources.rubrics.map(r => `
            <div class="group-card">
              <strong>${r.title}</strong>
              <p style="font-size:0.85rem;color:var(--text-muted);margin-top:0.35rem">${r.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  initTabs();
});

function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.tab-panel');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      panels.forEach(p => p.classList.toggle('active', p.id === `tab-${tab}`));
    });
  });
}
