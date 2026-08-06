/**
 * 全站复用导航组件
 * 用法：在页面 body 开头引入 nav.js，并调用 renderNav('当前页面标识')
 * 可选标识：home | courses | course | message | about
 */

const NAV_ITEMS = [
  { id: 'home', label: '首页', href: 'index.html', icon: '🏠' },
  { id: 'courses', label: '课程库', href: 'index.html#courses', icon: '📚' },
  { id: 'message', label: '留言板', href: 'message-board.html', icon: '💬' },
  { id: 'about', label: '关于', href: 'about.html', icon: 'ℹ️' }
];

function renderNav(activeId) {
  const nav = document.createElement('nav');
  nav.className = 'site-nav';
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="index.html" class="nav-brand">
        <span class="brand-icon">🔬</span>
        <span class="brand-text">
          <strong>全重实验室</strong>
          <small>项目式学习</small>
        </span>
      </a>
      <button class="nav-toggle" aria-label="打开菜单" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links">
        ${NAV_ITEMS.map(item => `
          <li>
            <a href="${item.href}"
               class="nav-link ${activeId === item.id || (activeId === 'course' && item.id === 'courses') ? 'active' : ''}"
               data-nav-id="${item.id}">
              <span class="nav-icon">${item.icon}</span>
              ${item.label}
            </a>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  const placeholder = document.getElementById('site-nav');
  if (placeholder) {
    placeholder.replaceWith(nav);
  } else {
    document.body.insertBefore(nav, document.body.firstChild);
  }

  const toggle = nav.querySelector('.nav-toggle');
  const links = nav.querySelector('.nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <strong>全重实验室项目式学习</strong>
        <p>激发创新思维 · 培养实践能力 · 探索科技未来</p>
      </div>
      <div class="footer-links">
        ${NAV_ITEMS.map(item => `<a href="${item.href}">${item.label}</a>`).join('')}
      </div>
      <p class="footer-copy">© 2026 全重实验室 · 教学演示站点</p>
    </div>
  `;

  const placeholder = document.getElementById('site-footer');
  if (placeholder) {
    placeholder.replaceWith(footer);
  } else {
    document.body.appendChild(footer);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page) {
    renderNav(page);
    renderFooter();
  }
});
