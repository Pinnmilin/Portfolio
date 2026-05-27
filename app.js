'use strict';

// ===== Default Data =====
const DEFAULT_DATA = {
  name: 'Your Name',
  title: 'Full Stack Developer',
  bio: 'I build beautiful, functional web applications with a focus on clean code and great user experience.',
  photo: '',
  about_p1: "I'm a passionate developer with a love for creating elegant solutions to complex problems. With several years of experience in web development, I've worked on everything from small personal projects to large-scale enterprise applications.",
  about_p2: "When I'm not coding, you can find me exploring new technologies, contributing to open source, or enjoying the outdoors. I believe in continuous learning and always strive to improve my craft.",
  fact_years: '3+',
  fact_projects: '20+',
  fact_clients: '10+',
  location: 'Bangkok, Thailand',
  degree: 'B.Sc. Computer Science',
  status: 'Open to Opportunities',
  website: 'yourwebsite.com',
  contact_desc: "Have a project in mind or want to collaborate? I'd love to hear from you. Feel free to reach out through any of the channels below.",
  skills: [
    { id: 1, icon: '🖥️', title: 'Frontend', tags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'] },
    { id: 2, icon: '⚙️', title: 'Backend', tags: ['Node.js', 'Python', 'FastAPI', 'PostgreSQL'] },
    { id: 3, icon: '☁️', title: 'DevOps', tags: ['Docker', 'AWS', 'CI/CD', 'Nginx'] },
    { id: 4, icon: '🎨', title: 'Design', tags: ['Figma', 'UI/UX', 'Prototyping'] },
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      desc: 'A full-featured e-commerce app with cart, payments, and inventory management.',
      tags: ['React', 'Node.js', 'Stripe'],
      thumb: '',
      demo: '#',
      repo: '#',
    },
    {
      id: 2,
      title: 'Task Management App',
      desc: 'A Kanban-style project manager with real-time collaboration and drag-and-drop.',
      tags: ['Next.js', 'WebSockets', 'Prisma'],
      thumb: '',
      demo: '#',
      repo: '#',
    },
    {
      id: 3,
      title: 'AI Chat Interface',
      desc: 'A sleek chat UI that integrates with LLM APIs to provide intelligent conversations.',
      tags: ['React', 'OpenAI', 'Vercel'],
      thumb: '',
      demo: '#',
      repo: '#',
    },
  ],
  experience: [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'Tech Company Inc.',
      period: '2022 – Present',
      desc: 'Led the frontend team in building a SaaS platform serving 50K+ users. Improved performance by 40% through code splitting and lazy loading.',
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Startup Studio',
      period: '2020 – 2022',
      desc: 'Built and shipped multiple MVPs from scratch. Worked across the stack using React, Node.js, and various cloud services.',
    },
    {
      id: 3,
      title: 'Junior Web Developer',
      company: 'Digital Agency',
      period: '2019 – 2020',
      desc: 'Developed responsive websites and web apps for clients. Gained hands-on experience with modern frontend tooling.',
    },
  ],
  contact_links: [
    { id: 1, icon: '📧', label: 'Email', value: 'hello@yourname.com', href: 'mailto:hello@yourname.com' },
    { id: 2, icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/yourname', href: '#' },
    { id: 3, icon: '🐙', label: 'GitHub', value: 'github.com/yourname', href: '#' },
  ],
};

let data = {};
let isEditMode = false;
let originalData = {};

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  render();
  bindEditableFields();
  document.getElementById('footer-year').textContent = new Date().getFullYear();
  window.addEventListener('scroll', handleNavScroll);
});

function loadData() {
  try {
    const stored = localStorage.getItem('portfolio_data');
    data = stored ? JSON.parse(stored) : deepClone(DEFAULT_DATA);
  } catch {
    data = deepClone(DEFAULT_DATA);
  }
}

function saveData() {
  collectEditableFields();
  try {
    localStorage.setItem('portfolio_data', JSON.stringify(data));
    showToast('Changes saved!', 'success');
    originalData = deepClone(data);
    exitEditMode();
  } catch {
    showToast('Failed to save.', 'error');
  }
}

function cancelEdit() {
  data = deepClone(originalData);
  render();
  bindEditableFields();
  exitEditMode();
  showToast('Changes discarded.', '');
}

// ===== Render =====
function render() {
  renderSimpleFields();
  renderSkills();
  renderProjects();
  renderExperience();
  renderContactLinks();
  renderPhoto();
}

function renderSimpleFields() {
  const fields = [
    ['hero-name', data.name],
    ['nav-name', data.name],
    ['footer-name', data.name],
    ['hero-title', data.title],
    ['hero-bio', data.bio],
    ['about-p1', data.about_p1],
    ['about-p2', data.about_p2],
    ['fact-years', data.fact_years],
    ['fact-projects', data.fact_projects],
    ['fact-clients', data.fact_clients],
    ['about-location', data.location],
    ['about-degree', data.degree],
    ['about-status', data.status],
    ['about-website', data.website],
    ['contact-desc', data.contact_desc],
  ];
  fields.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && el.textContent !== val) el.textContent = val;
  });
}

function renderPhoto() {
  const img = document.getElementById('hero-avatar');
  if (data.photo) {
    img.src = data.photo;
  } else {
    const initials = (data.name || 'YN').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    img.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(initials)}&backgroundColor=4f46e5`;
  }
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  container.innerHTML = data.skills.map(cat => `
    <div class="skill-category" data-id="${cat.id}">
      <button class="btn-delete-item" onclick="deleteSkillCategory(${cat.id})" title="Delete category">✕</button>
      <div class="skill-category-header">
        <span class="skill-category-icon">${escHtml(cat.icon)}</span>
        <span class="skill-category-title editable-dynamic" data-type="skill" data-id="${cat.id}" data-key="title">${escHtml(cat.title)}</span>
      </div>
      <div class="skill-tags" id="skill-tags-${cat.id}">
        ${cat.tags.map((t, i) => `
          <span class="skill-tag" onclick="editSkillTag(${cat.id}, ${i})">
            ${escHtml(t)}<span class="tag-edit-indicator"></span>
          </span>`).join('')}
        <button class="btn-add-tag hidden edit-only" onclick="addSkillTag(${cat.id})">+</button>
      </div>
    </div>
  `).join('');
  bindDynamicEditables();
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  container.innerHTML = data.projects.map(p => `
    <div class="project-card" data-id="${p.id}">
      <button class="btn-delete-item" onclick="deleteProject(${p.id})" title="Delete project">✕</button>
      <img class="project-thumb"
        src="${p.thumb || ''}"
        onerror="this.style.background='linear-gradient(135deg,#1e1e2a,#3730a3)';this.src=''"
        alt="${escHtml(p.title)}" />
      <div class="project-body">
        <div class="project-tags">
          ${p.tags.map(t => `<span class="project-tag">${escHtml(t)}</span>`).join('')}
        </div>
        <div class="project-title editable-dynamic" data-type="project" data-id="${p.id}" data-key="title">${escHtml(p.title)}</div>
        <div class="project-desc editable-dynamic" data-type="project" data-id="${p.id}" data-key="desc">${escHtml(p.desc)}</div>
        <div class="project-links">
          ${p.demo ? `<a href="${escHtml(p.demo)}" target="_blank" class="project-link">🔗 Live Demo</a>` : ''}
          ${p.repo ? `<a href="${escHtml(p.repo)}" target="_blank" class="project-link">📁 Repo</a>` : ''}
          <button class="btn-add-item hidden edit-only" style="margin-top:0;padding:6px 12px;font-size:12px;" onclick="editProject(${p.id})">Edit</button>
        </div>
      </div>
    </div>
  `).join('');
  bindDynamicEditables();
}

function renderExperience() {
  const container = document.getElementById('experience-container');
  container.innerHTML = data.experience.map(e => `
    <div class="timeline-item" data-id="${e.id}">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <button class="btn-delete-item" onclick="deleteExperience(${e.id})" title="Delete">✕</button>
        <div class="timeline-header">
          <div class="timeline-title editable-dynamic" data-type="exp" data-id="${e.id}" data-key="title">${escHtml(e.title)}</div>
          <span class="timeline-period editable-dynamic" data-type="exp" data-id="${e.id}" data-key="period">${escHtml(e.period)}</span>
        </div>
        <div class="timeline-company editable-dynamic" data-type="exp" data-id="${e.id}" data-key="company">${escHtml(e.company)}</div>
        <div class="timeline-desc editable-dynamic" data-type="exp" data-id="${e.id}" data-key="desc">${escHtml(e.desc)}</div>
      </div>
    </div>
  `).join('');
  bindDynamicEditables();
}

function renderContactLinks() {
  const container = document.getElementById('contact-links-container');
  container.innerHTML = data.contact_links.map(link => `
    <div class="contact-link-item" data-id="${link.id}">
      <button class="btn-delete-item" onclick="deleteContactLink(${link.id})" title="Delete">✕</button>
      <span class="contact-link-icon">${escHtml(link.icon)}</span>
      <div class="contact-link-text">
        <span class="contact-link-label">${escHtml(link.label)}</span>
        <a href="${escHtml(link.href)}" class="contact-link-value">${escHtml(link.value)}</a>
      </div>
      <button class="btn-add-item hidden edit-only" style="margin-top:0;padding:5px 12px;font-size:12px;" onclick="editContactLink(${link.id})">Edit</button>
    </div>
  `).join('');
}

// ===== Edit Mode =====
function toggleEditMode() {
  if (isEditMode) {
    cancelEdit();
  } else {
    enterEditMode();
  }
}

function enterEditMode() {
  originalData = deepClone(data);
  isEditMode = true;
  document.body.classList.add('edit-mode');
  document.getElementById('edit-bar').classList.remove('hidden');
  document.querySelectorAll('.editable').forEach(el => {
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'true');
  });
  document.querySelectorAll('.editable-dynamic').forEach(el => {
    el.setAttribute('contenteditable', 'true');
  });
  showToast('Edit mode enabled. Click any text to edit.', '');
}

function exitEditMode() {
  isEditMode = false;
  document.body.classList.remove('edit-mode');
  document.getElementById('edit-bar').classList.add('hidden');
  document.querySelectorAll('[contenteditable]').forEach(el => {
    el.removeAttribute('contenteditable');
    el.removeAttribute('spellcheck');
  });
}

function bindEditableFields() {
  // Static editable fields already have data-field attribute
  document.querySelectorAll('.editable[data-field]').forEach(el => {
    el.textContent = data[el.dataset.field] || '';
  });
}

function bindDynamicEditables() {
  if (isEditMode) {
    document.querySelectorAll('.editable-dynamic').forEach(el => {
      el.setAttribute('contenteditable', 'true');
    });
  }
}

function collectEditableFields() {
  // Collect static fields
  document.querySelectorAll('.editable[data-field]').forEach(el => {
    data[el.dataset.field] = el.textContent.trim();
  });
  // Collect dynamic fields
  document.querySelectorAll('.editable-dynamic').forEach(el => {
    const { type, id, key } = el.dataset;
    const numId = parseInt(id);
    const val = el.textContent.trim();
    if (type === 'skill') {
      const cat = data.skills.find(s => s.id === numId);
      if (cat) cat[key] = val;
    } else if (type === 'project') {
      const proj = data.projects.find(p => p.id === numId);
      if (proj) proj[key] = val;
    } else if (type === 'exp') {
      const exp = data.experience.find(e => e.id === numId);
      if (exp) exp[key] = val;
    }
  });
  // Sync name fields
  const name = document.getElementById('hero-name')?.textContent.trim();
  if (name) { data.name = name; }
}

// ===== Skills =====
function addSkillCategory() {
  openModal('Add Skill Category', `
    <div class="form-group"><label>Icon (emoji)</label><input id="m-icon" value="💡" maxlength="4" /></div>
    <div class="form-group"><label>Category Name</label><input id="m-title" placeholder="e.g. Mobile" /></div>
    <div class="form-group"><label>Skills (comma separated)</label><input id="m-tags" placeholder="Swift, Kotlin, Flutter" /></div>
  `, () => {
    const icon = document.getElementById('m-icon').value.trim() || '💡';
    const title = document.getElementById('m-title').value.trim();
    const tags = document.getElementById('m-tags').value.split(',').map(t => t.trim()).filter(Boolean);
    if (!title) return showToast('Category name required.', 'error');
    data.skills.push({ id: Date.now(), icon, title, tags });
    renderSkills();
  });
}

function deleteSkillCategory(id) {
  data.skills = data.skills.filter(s => s.id !== id);
  renderSkills();
}

function editSkillTag(catId, tagIndex) {
  if (!isEditMode) return;
  const cat = data.skills.find(s => s.id === catId);
  if (!cat) return;
  const newTag = prompt('Edit skill tag:', cat.tags[tagIndex]);
  if (newTag === null) return;
  if (newTag.trim() === '') {
    cat.tags.splice(tagIndex, 1);
  } else {
    cat.tags[tagIndex] = newTag.trim();
  }
  renderSkills();
}

function addSkillTag(catId) {
  const cat = data.skills.find(s => s.id === catId);
  if (!cat) return;
  const newTag = prompt('New skill tag:');
  if (newTag && newTag.trim()) {
    cat.tags.push(newTag.trim());
    renderSkills();
  }
}

// ===== Projects =====
function addProject() {
  openProjectModal(null);
}

function editProject(id) {
  const proj = data.projects.find(p => p.id === id);
  if (proj) openProjectModal(proj);
}

function openProjectModal(proj) {
  const isNew = !proj;
  openModal(isNew ? 'Add Project' : 'Edit Project', `
    <div class="form-group"><label>Title</label><input id="m-title" value="${escHtml(proj?.title || '')}" /></div>
    <div class="form-group"><label>Description</label><textarea id="m-desc" rows="3">${escHtml(proj?.desc || '')}</textarea></div>
    <div class="form-group"><label>Tags (comma separated)</label><input id="m-tags" value="${escHtml((proj?.tags || []).join(', '))}" /></div>
    <div class="form-group"><label>Thumbnail URL</label><input id="m-thumb" value="${escHtml(proj?.thumb || '')}" placeholder="https://..." /></div>
    <div class="form-group"><label>Demo URL</label><input id="m-demo" value="${escHtml(proj?.demo || '')}" placeholder="https://..." /></div>
    <div class="form-group"><label>Repo URL</label><input id="m-repo" value="${escHtml(proj?.repo || '')}" placeholder="https://..." /></div>
  `, () => {
    const title = document.getElementById('m-title').value.trim();
    if (!title) return showToast('Title required.', 'error');
    const updated = {
      id: proj?.id || Date.now(),
      title,
      desc: document.getElementById('m-desc').value.trim(),
      tags: document.getElementById('m-tags').value.split(',').map(t => t.trim()).filter(Boolean),
      thumb: document.getElementById('m-thumb').value.trim(),
      demo: document.getElementById('m-demo').value.trim(),
      repo: document.getElementById('m-repo').value.trim(),
    };
    if (isNew) {
      data.projects.push(updated);
    } else {
      const idx = data.projects.findIndex(p => p.id === proj.id);
      if (idx !== -1) data.projects[idx] = updated;
    }
    renderProjects();
  });
}

function deleteProject(id) {
  if (!confirm('Delete this project?')) return;
  data.projects = data.projects.filter(p => p.id !== id);
  renderProjects();
}

// ===== Experience =====
function addExperience() {
  openExperienceModal(null);
}

function openExperienceModal(exp) {
  const isNew = !exp;
  openModal(isNew ? 'Add Experience' : 'Edit Experience', `
    <div class="form-group"><label>Job Title</label><input id="m-title" value="${escHtml(exp?.title || '')}" /></div>
    <div class="form-group"><label>Company</label><input id="m-company" value="${escHtml(exp?.company || '')}" /></div>
    <div class="form-group"><label>Period (e.g. 2022 – Present)</label><input id="m-period" value="${escHtml(exp?.period || '')}" /></div>
    <div class="form-group"><label>Description</label><textarea id="m-desc" rows="4">${escHtml(exp?.desc || '')}</textarea></div>
  `, () => {
    const title = document.getElementById('m-title').value.trim();
    if (!title) return showToast('Job title required.', 'error');
    const updated = {
      id: exp?.id || Date.now(),
      title,
      company: document.getElementById('m-company').value.trim(),
      period: document.getElementById('m-period').value.trim(),
      desc: document.getElementById('m-desc').value.trim(),
    };
    if (isNew) {
      data.experience.unshift(updated);
    } else {
      const idx = data.experience.findIndex(e => e.id === exp.id);
      if (idx !== -1) data.experience[idx] = updated;
    }
    renderExperience();
  });
}

function deleteExperience(id) {
  if (!confirm('Delete this experience?')) return;
  data.experience = data.experience.filter(e => e.id !== id);
  renderExperience();
}

// ===== Contact Links =====
function addContactLink() {
  openContactLinkModal(null);
}

function editContactLink(id) {
  const link = data.contact_links.find(l => l.id === id);
  if (link) openContactLinkModal(link);
}

function openContactLinkModal(link) {
  const isNew = !link;
  openModal(isNew ? 'Add Contact Link' : 'Edit Contact Link', `
    <div class="form-group"><label>Icon (emoji)</label><input id="m-icon" value="${escHtml(link?.icon || '🔗')}" maxlength="4" /></div>
    <div class="form-group"><label>Label</label><input id="m-label" value="${escHtml(link?.label || '')}" placeholder="GitHub, Email..." /></div>
    <div class="form-group"><label>Display Value</label><input id="m-value" value="${escHtml(link?.value || '')}" /></div>
    <div class="form-group"><label>URL / Href</label><input id="m-href" value="${escHtml(link?.href || '')}" placeholder="https://..." /></div>
  `, () => {
    const label = document.getElementById('m-label').value.trim();
    if (!label) return showToast('Label required.', 'error');
    const updated = {
      id: link?.id || Date.now(),
      icon: document.getElementById('m-icon').value.trim() || '🔗',
      label,
      value: document.getElementById('m-value').value.trim(),
      href: document.getElementById('m-href').value.trim(),
    };
    if (isNew) {
      data.contact_links.push(updated);
    } else {
      const idx = data.contact_links.findIndex(l => l.id === link.id);
      if (idx !== -1) data.contact_links[idx] = updated;
    }
    renderContactLinks();
  });
}

function deleteContactLink(id) {
  data.contact_links = data.contact_links.filter(l => l.id !== id);
  renderContactLinks();
}

// ===== Photo =====
function changePhoto() {
  document.getElementById('photo-input').click();
}

function handlePhotoChange(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    data.photo = e.target.result;
    renderPhoto();
  };
  reader.readAsDataURL(file);
}

// ===== Modal =====
function openModal(title, bodyHtml, onSave) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" onclick="event.stopPropagation()">
      <h3>${escHtml(title)}</h3>
      ${bodyHtml}
      <div class="modal-actions">
        <button class="btn-modal-cancel" id="modal-cancel-btn">Cancel</button>
        <button class="btn-modal-save" id="modal-save-btn">Save</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', () => overlay.remove());
  overlay.querySelector('#modal-cancel-btn').addEventListener('click', () => overlay.remove());
  overlay.querySelector('#modal-save-btn').addEventListener('click', () => {
    onSave();
    overlay.remove();
  });
  // Focus first input
  setTimeout(() => overlay.querySelector('input, textarea')?.focus(), 50);
}

// ===== Toast =====
function showToast(msg, type = '') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// ===== Contact Form =====
function handleFormSubmit(event) {
  event.preventDefault();
  showToast('Message sent! (Demo only)', 'success');
  event.target.reset();
}

// ===== Nav Scroll =====
function handleNavScroll() {
  const nav = document.getElementById('nav');
  if (window.scrollY > 20) {
    nav.style.borderBottomColor = 'rgba(42,42,58,.8)';
  } else {
    nav.style.borderBottomColor = '';
  }
}

// ===== Utils =====
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
