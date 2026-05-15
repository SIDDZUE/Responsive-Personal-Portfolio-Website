'use strict';

/* ── Default profile data ─────────────────────────────────────────────── */
const DEFAULT = {
  name: 'Your Name', initials: 'YN',
  roles: ['Full-Stack Developer','UI/UX Enthusiast','Open Source Contributor','Lifelong Learner'],
  tagline: 'A passionate developer who loves building clean, user-friendly web applications. I turn ideas into elegant digital experiences.',
  bio1: "I'm a Computer Science student with a passion for web development and software engineering. I enjoy creating things that live on the internet — from websites and applications to everything in between.",
  bio2: "My goal is to build products that provide pixel-perfect, performant experiences. When I'm not coding, you'll find me reading tech blogs, contributing to open source, or learning a new framework.",
  cvUrl: '#', email: 'your.email@example.com', phone: '+1 (234) 567-890',
  location: 'City, Country', github: '#', linkedin: '#', twitter: '#',
  copyright: new Date().getFullYear() + ' Your Name',
  stats: [
    {value:10,label:'Projects'},{value:2,label:'Years Learning'},
    {value:6,label:'Technologies'},{value:500,label:'GitHub Commits'}
  ],
  skills: [
    {name:'HTML & CSS',desc:'Semantic markup, Flexbox, Grid, animations',level:90},
    {name:'JavaScript',desc:'ES6+, DOM manipulation, async programming',level:80},
    {name:'UI/UX Design',desc:'Figma, wireframing, responsive design',level:75},
    {name:'Git & GitHub',desc:'Version control, branching, collaboration',level:85},
    {name:'Responsive Design',desc:'Mobile-first, media queries, fluid layouts',level:88},
    {name:'Soft Skills',desc:'Problem solving, teamwork, communication',level:92}
  ],
  education: [
    {degree:'Bachelor of Technology — Computer Science',institution:'University Name (2023 — Present) • CGPA: 8.5'},
    {degree:'Higher Secondary — Science',institution:'College Name (2021 — 2023) • Percentage: 85%'}
  ],
  experience: [
    {title:'Web Development Intern',company:'Company Name (Jun 2025)',desc:'Developed responsive web applications using modern technologies and best practices.'}
  ],
  projects: [
    {num:'01',title:'Project Title One',desc:'A brief description of this project. Explain what problem it solves.',tech:'HTML, CSS, JavaScript',category:'frontend',github:'#',demo:'#'},
    {num:'02',title:'Project Title Two',desc:'Describe the key features and technologies used. Keep it concise.',tech:'Python, Flask, API',category:'fullstack',github:'#',demo:'#'},
    {num:'03',title:'Project Title Three',desc:'Another project description. Mention the impact or any metrics.',tech:'React, Node.js, MongoDB',category:'frontend',github:'#',demo:'#'}
  ]
};

/* ── Storage helpers ──────────────────────────────────────────────────── */
function loadProfile() {
  try { return Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem('portfolio_profile') || '{}')); }
  catch(e) { return Object.assign({}, DEFAULT); }
}
function saveProfile(data) { localStorage.setItem('portfolio_profile', JSON.stringify(data)); }
function loadPhoto() { return localStorage.getItem('portfolio_photo') || ''; }
function savePhoto(dataUrl) {
  try { localStorage.setItem('portfolio_photo', dataUrl); }
  catch(e) { alert('Photo is too large for browser storage. Try a smaller image (under 1 MB).'); }
}

/* ── Apply profile to DOM ─────────────────────────────────────────────── */
function applyProfile(p) {
  document.title = p.name + ' | Portfolio';
  const meta = document.querySelector('meta[name="author"]');
  if (meta) meta.content = p.name;

  setText('profile-name', p.name);
  setText('profile-initials', p.initials);
  setText('profile-tagline', p.tagline);
  setText('profile-bio1', p.bio1);
  setText('profile-bio2', p.bio2);
  setText('nav-logo', p.initials + '.');
  setText('footer-logo', p.initials + '.');
  setText('footer-copyright', '\u00a9 ' + p.copyright);
  setText('contact-location', p.location);

  setAttr('profile-cv', 'href', p.cvUrl);
  setLink('contact-email', 'mailto:' + p.email, p.email);
  setLink('contact-phone', 'tel:' + p.phone.replace(/\D/g,''), p.phone);
  setAttr('social-github', 'href', p.github);
  setAttr('social-linkedin', 'href', p.linkedin);
  setAttr('social-twitter', 'href', p.twitter);
  setAttr('social-email', 'href', 'mailto:' + p.email);

  // Stats
  const statItems = document.querySelectorAll('.stat-item');
  p.stats.forEach((s, i) => {
    if (!statItems[i]) return;
    const num = statItems[i].querySelector('.stat-number');
    const lbl = statItems[i].querySelector('.stat-label');
    if (num) num.dataset.target = s.value;
    if (lbl) lbl.textContent = s.label;
  });

  // Skills grid
  const skillIcons = [
    'bx-code','bx-circuit-board','bx-brush-sparkles',
    'bx-folder-cog','bx-shadows','bx-handshake'
  ];
  const sg = document.getElementById('skills-grid');
  if (sg) {
    sg.innerHTML = p.skills.map((s, i) => {
      const icon = skillIcons[i % skillIcons.length];
      return `<div class="skill-card reveal">
        <div class="skill-icon"><img src="images/icons/svgs/filled/regular/400/${icon}.svg" alt="" width="24" height="24"></div>
        <div class="skill-body">
          <h3>${esc(s.name)}</h3>
          <p class="skill-desc">${esc(s.desc)}</p>
          <div class="progress-track"><div class="progress-fill" data-width="${s.level}%"></div></div>
        </div>
      </div>`;
    }).join('');
  }

  // Education timeline
  const et = document.getElementById('education-timeline');
  if (et) et.innerHTML = p.education.map(e =>
    `<div class="timeline-item"><strong>${esc(e.degree)}</strong><span>${esc(e.institution)}</span></div>`
  ).join('');

  // Experience timeline
  const xt = document.getElementById('experience-timeline');
  if (xt) xt.innerHTML = p.experience.map(e =>
    `<div class="timeline-item"><strong>${esc(e.title)}</strong><span>${esc(e.company)}</span><p>${esc(e.desc)}</p></div>`
  ).join('');

  // Projects grid
  const pg = document.getElementById('projects-grid');
  if (pg) {
    pg.innerHTML = p.projects.map(pr => {
      const tags = pr.tech.split(',').map(t => `<span>${esc(t.trim())}</span>`).join('');
      return `<div class="project-card reveal" data-category="${esc(pr.category)}">
        <div class="project-img-wrapper"><span class="project-placeholder">${esc(pr.num)}</span></div>
        <div class="project-info">
          <h3>${esc(pr.title)}</h3>
          <p>${esc(pr.desc)}</p>
          <div class="project-tech">${tags}</div>
          <div class="project-links">
            <a href="${esc(pr.github)}" class="btn btn-sm btn-outline" target="_blank" rel="noopener">GitHub</a>
            <a href="${esc(pr.demo)}" class="btn btn-sm btn-primary" target="_blank" rel="noopener">Live Demo</a>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  // Re-observe newly rendered .reveal elements so navigation.js scroll-reveal works
  requestAnimationFrame(() => {
    document.querySelectorAll('.progress-fill').forEach(el => {
      el.style.width = el.dataset.width || '0%';
    });

    // Create a fresh observer for dynamically rendered cards
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('#skills-grid .reveal, #projects-grid .reveal').forEach(el => {
      el.classList.remove('active'); // reset first
      revealObs.observe(el);
    });
  });

  // Profile photo
  const photo = loadPhoto();
  const photoEl = document.getElementById('profile-photo');
  const initialsEl = document.getElementById('profile-initials');
  if (photoEl && initialsEl) {
    if (photo) {
      photoEl.src = photo;
      photoEl.style.display = 'block';
      initialsEl.style.display = 'none';
    } else {
      photoEl.style.display = 'none';
      initialsEl.style.display = '';
    }
  }
}

function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function setAttr(id, attr, val) { const el = document.getElementById(id); if (el) el.setAttribute(attr, val); }
function setLink(id, href, text) { const el = document.getElementById(id); if (el) { el.href = href; el.textContent = text; } }
function esc(str) { return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

/* ── Build editor panel HTML ──────────────────────────────────────────── */
function buildEditor() {
  const overlay = document.createElement('div');
  overlay.className = 'editor-overlay';
  overlay.id = 'editor-overlay';

  const panel = document.createElement('div');
  panel.className = 'editor-panel';
  panel.id = 'editor-panel';
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Edit Profile');

  panel.innerHTML = `
    <div class="editor-header">
      <div>
        <h2>✏️ Edit Profile</h2>
        <p>Changes save to your browser. Reload to see them live.</p>
      </div>
      <button class="editor-close" id="editor-close" aria-label="Close editor">✕</button>
    </div>
    <div class="editor-tabs" role="tablist">
      <button class="editor-tab active" data-tab="profile">Profile</button>
      <button class="editor-tab" data-tab="contact">Contact</button>
      <button class="editor-tab" data-tab="stats">Stats</button>
      <button class="editor-tab" data-tab="skills">Skills</button>
      <button class="editor-tab" data-tab="projects">Projects</button>
      <button class="editor-tab" data-tab="timeline">Timeline</button>
    </div>
    <div class="editor-body">

      <!-- PROFILE TAB -->
      <div class="editor-pane active" data-pane="profile">
        <span class="editor-section-label">Profile Photo</span>
        <div class="editor-photo-upload">
          <div class="editor-photo-preview" id="ep-photo-preview">
            <img id="ep-photo-img" src="" alt="" style="display:none;width:100%;height:100%;object-fit:cover;border-radius:50%;">
            <span id="ep-photo-placeholder">📷</span>
          </div>
          <div class="editor-photo-actions">
            <label class="editor-upload-btn" for="ep-photo-input">Upload Photo</label>
            <input type="file" id="ep-photo-input" accept="image/*" style="display:none;">
            <button class="editor-remove-photo-btn" id="ep-remove-photo">Remove</button>
          </div>
          <p class="editor-photo-hint">JPG, PNG or WebP · Stored in your browser · Keep under 1 MB</p>
        </div>
        <span class="editor-section-label">Identity</span>
        <div class="editor-row">
          <div class="editor-field"><label>Full Name</label><input id="ep-name" type="text" placeholder="Your Name"></div>
          <div class="editor-field"><label>Initials</label><input id="ep-initials" type="text" placeholder="YN" maxlength="4"></div>
        </div>
        <div class="editor-field"><label>Tagline / Hero Description</label><textarea id="ep-tagline" rows="3"></textarea></div>
        <span class="editor-section-label">About Bio</span>
        <div class="editor-field"><label>Paragraph 1</label><textarea id="ep-bio1" rows="4"></textarea></div>
        <div class="editor-field"><label>Paragraph 2</label><textarea id="ep-bio2" rows="4"></textarea></div>
        <div class="editor-field"><label>CV / Resume URL (link or relative path)</label><input id="ep-cv" type="text" placeholder="assets/resume.pdf"></div>
        <span class="editor-section-label">Typing Roles (one per line)</span>
        <div class="editor-field"><textarea id="ep-roles" rows="5" placeholder="Full-Stack Developer&#10;UI/UX Enthusiast"></textarea></div>
        <span class="editor-section-label">Footer</span>
        <div class="editor-field"><label>Copyright Text (after ©)</label><input id="ep-copyright" type="text" placeholder="2026 Your Name. All rights reserved."></div>
      </div>

      <!-- CONTACT TAB -->
      <div class="editor-pane" data-pane="contact">
        <span class="editor-section-label">Contact Details</span>
        <div class="editor-field"><label>Email Address</label><input id="ep-email" type="email" placeholder="you@example.com"></div>
        <div class="editor-field"><label>Phone Number</label><input id="ep-phone" type="text" placeholder="+1 (234) 567-890"></div>
        <div class="editor-field"><label>Location</label><input id="ep-location" type="text" placeholder="City, Country"></div>
        <span class="editor-section-label">Social Links</span>
        <div class="editor-field"><label>GitHub URL</label><input id="ep-github" type="url" placeholder="https://github.com/username"></div>
        <div class="editor-field"><label>LinkedIn URL</label><input id="ep-linkedin" type="url" placeholder="https://linkedin.com/in/username"></div>
        <div class="editor-field"><label>Twitter / X URL</label><input id="ep-twitter" type="url" placeholder="https://twitter.com/username"></div>
      </div>

      <!-- STATS TAB -->
      <div class="editor-pane" data-pane="stats">
        <span class="editor-section-label">Counter Stats</span>
        <div id="ep-stats-list"></div>
      </div>

      <!-- SKILLS TAB -->
      <div class="editor-pane" data-pane="skills">
        <span class="editor-section-label">Skills</span>
        <div id="ep-skills-list"></div>
        <button class="editor-add-btn" id="ep-add-skill">+ Add Skill</button>
      </div>

      <!-- PROJECTS TAB -->
      <div class="editor-pane" data-pane="projects">
        <span class="editor-section-label">Projects</span>
        <div id="ep-projects-list"></div>
        <button class="editor-add-btn" id="ep-add-project">+ Add Project</button>
      </div>

      <!-- TIMELINE TAB -->
      <div class="editor-pane" data-pane="timeline">
        <span class="editor-section-label">Education</span>
        <div id="ep-edu-list"></div>
        <button class="editor-add-btn" id="ep-add-edu">+ Add Education</button>
        <span class="editor-section-label" style="margin-top:1.5rem">Experience</span>
        <div id="ep-exp-list"></div>
        <button class="editor-add-btn" id="ep-add-exp">+ Add Experience</button>
      </div>

    </div>
    <div class="editor-footer">
      <button class="editor-btn editor-btn-secondary" id="editor-reset">Reset</button>
      <button class="editor-btn editor-btn-primary" id="editor-save">Save Changes</button>
    </div>`;

  document.body.appendChild(overlay);
  document.body.appendChild(panel);

  const toast = document.createElement('div');
  toast.className = 'editor-toast';
  toast.id = 'editor-toast';
  toast.textContent = '✅ Profile saved!';
  document.body.appendChild(toast);
}

/* ── Populate form fields ─────────────────────────────────────────────── */
function populateForm(p) {
  setVal('ep-name', p.name);
  setVal('ep-initials', p.initials);
  setVal('ep-tagline', p.tagline);
  setVal('ep-bio1', p.bio1);
  setVal('ep-bio2', p.bio2);
  setVal('ep-cv', p.cvUrl);
  setVal('ep-roles', (p.roles || []).join('\n'));
  setVal('ep-copyright', p.copyright);
  setVal('ep-email', p.email);
  setVal('ep-phone', p.phone);
  setVal('ep-location', p.location);
  setVal('ep-github', p.github);
  setVal('ep-linkedin', p.linkedin);
  setVal('ep-twitter', p.twitter);

  renderStatFields(p.stats);
  renderSkillFields(p.skills);
  renderProjectFields(p.projects);
  renderEduFields(p.education);
  renderExpFields(p.experience);
}
function setVal(id, val) { const el = document.getElementById(id); if (el) el.value = val || ''; }

/* ── Repeatable field renderers ───────────────────────────────────────── */
function renderStatFields(stats) {
  document.getElementById('ep-stats-list').innerHTML = stats.map((s,i) => `
    <div class="editor-item">
      <div class="editor-item-header"><span class="editor-item-title">Stat ${i+1}</span></div>
      <div class="editor-row">
        <div class="editor-field"><label>Number</label><input type="number" data-stat="${i}" data-key="value" value="${s.value}" min="0"></div>
        <div class="editor-field"><label>Label</label><input type="text" data-stat="${i}" data-key="label" value="${s.label}"></div>
      </div>
    </div>`).join('');
}

function renderSkillFields(skills) {
  document.getElementById('ep-skills-list').innerHTML = skills.map((s,i) => `
    <div class="editor-item" data-skill-idx="${i}">
      <div class="editor-item-header">
        <span class="editor-item-title">Skill ${i+1}</span>
        <button class="editor-item-remove" data-remove-skill="${i}" aria-label="Remove skill">✕</button>
      </div>
      <div class="editor-field"><label>Name</label><input type="text" data-skill="${i}" data-key="name" value="${esc(s.name)}"></div>
      <div class="editor-field"><label>Description</label><input type="text" data-skill="${i}" data-key="desc" value="${esc(s.desc)}"></div>
      <div class="editor-field"><label>Level</label>
        <div class="skill-level-row">
          <input type="range" min="0" max="100" data-skill="${i}" data-key="level" value="${s.level}" oninput="this.nextElementSibling.textContent=this.value+'%'">
          <span class="skill-level-value">${s.level}%</span>
        </div>
      </div>
    </div>`).join('');

  document.querySelectorAll('[data-remove-skill]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.removeSkill;
      const p = collectForm();
      p.skills.splice(idx, 1);
      renderSkillFields(p.skills);
    });
  });
}

function renderProjectFields(projects) {
  document.getElementById('ep-projects-list').innerHTML = projects.map((pr,i) => `
    <div class="editor-item" data-proj-idx="${i}">
      <div class="editor-item-header">
        <span class="editor-item-title">Project ${i+1}</span>
        <button class="editor-item-remove" data-remove-proj="${i}" aria-label="Remove project">✕</button>
      </div>
      <div class="editor-row">
        <div class="editor-field"><label>Number Label</label><input type="text" data-proj="${i}" data-key="num" value="${esc(pr.num)}" maxlength="3"></div>
        <div class="editor-field"><label>Category</label>
          <select data-proj="${i}" data-key="category">
            <option value="frontend" ${pr.category==='frontend'?'selected':''}>Frontend</option>
            <option value="fullstack" ${pr.category==='fullstack'?'selected':''}>Full-Stack</option>
            <option value="other" ${pr.category==='other'?'selected':''}>Other</option>
          </select>
        </div>
      </div>
      <div class="editor-field"><label>Title</label><input type="text" data-proj="${i}" data-key="title" value="${esc(pr.title)}"></div>
      <div class="editor-field"><label>Description</label><textarea data-proj="${i}" data-key="desc" rows="2">${esc(pr.desc)}</textarea></div>
      <div class="editor-field"><label>Technologies (comma-separated)</label><input type="text" data-proj="${i}" data-key="tech" value="${esc(pr.tech)}"></div>
      <div class="editor-field"><label>GitHub URL</label><input type="url" data-proj="${i}" data-key="github" value="${esc(pr.github)}"></div>
      <div class="editor-field"><label>Live Demo URL</label><input type="url" data-proj="${i}" data-key="demo" value="${esc(pr.demo)}"></div>
    </div>`).join('');

  document.querySelectorAll('[data-remove-proj]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.removeProj;
      const p = collectForm();
      p.projects.splice(idx, 1);
      renderProjectFields(p.projects);
    });
  });
}

function renderEduFields(education) {
  document.getElementById('ep-edu-list').innerHTML = education.map((e,i) => `
    <div class="editor-item">
      <div class="editor-item-header">
        <span class="editor-item-title">Entry ${i+1}</span>
        <button class="editor-item-remove" data-remove-edu="${i}" aria-label="Remove">✕</button>
      </div>
      <div class="editor-field"><label>Degree / Qualification</label><input type="text" data-edu="${i}" data-key="degree" value="${esc(e.degree)}"></div>
      <div class="editor-field"><label>Institution & Year</label><input type="text" data-edu="${i}" data-key="institution" value="${esc(e.institution)}"></div>
    </div>`).join('');

  document.querySelectorAll('[data-remove-edu]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.removeEdu;
      const p = collectForm();
      p.education.splice(idx, 1);
      renderEduFields(p.education);
    });
  });
}

function renderExpFields(experience) {
  document.getElementById('ep-exp-list').innerHTML = experience.map((e,i) => `
    <div class="editor-item">
      <div class="editor-item-header">
        <span class="editor-item-title">Role ${i+1}</span>
        <button class="editor-item-remove" data-remove-exp="${i}" aria-label="Remove">✕</button>
      </div>
      <div class="editor-field"><label>Job Title</label><input type="text" data-exp="${i}" data-key="title" value="${esc(e.title)}"></div>
      <div class="editor-field"><label>Company & Duration</label><input type="text" data-exp="${i}" data-key="company" value="${esc(e.company)}"></div>
      <div class="editor-field"><label>Description</label><textarea data-exp="${i}" data-key="desc" rows="2">${esc(e.desc)}</textarea></div>
    </div>`).join('');

  document.querySelectorAll('[data-remove-exp]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = +btn.dataset.removeExp;
      const p = collectForm();
      p.experience.splice(idx, 1);
      renderExpFields(p.experience);
    });
  });
}

/* ── Collect form data ────────────────────────────────────────────────── */
function collectForm() {
  const get = id => (document.getElementById(id) || {}).value || '';
  const current = loadProfile();

  // Stats — read from DOM inputs
  const statInputs = document.querySelectorAll('[data-stat]');
  const stats = JSON.parse(JSON.stringify(current.stats));
  statInputs.forEach(el => {
    const i = +el.dataset.stat, key = el.dataset.key;
    if (stats[i]) stats[i][key] = key === 'value' ? (+el.value || 0) : el.value;
  });

  // Skills
  const skillEls = document.querySelectorAll('[data-skill]');
  const skillMap = {};
  skillEls.forEach(el => {
    const i = +el.dataset.skill;
    if (!skillMap[i]) skillMap[i] = Object.assign({}, current.skills[i] || {name:'',desc:'',level:50});
    skillMap[i][el.dataset.key] = el.dataset.key === 'level' ? +el.value : el.value;
  });
  const skills = Object.values(skillMap);

  // Projects
  const projEls = document.querySelectorAll('[data-proj]');
  const projMap = {};
  projEls.forEach(el => {
    const i = +el.dataset.proj;
    if (!projMap[i]) projMap[i] = Object.assign({}, current.projects[i] || {num:String(i+1).padStart(2,'0'),title:'',desc:'',tech:'',category:'frontend',github:'#',demo:'#'});
    projMap[i][el.dataset.key] = el.value;
  });
  const projects = Object.values(projMap);

  // Education
  const eduEls = document.querySelectorAll('[data-edu]');
  const eduMap = {};
  eduEls.forEach(el => {
    const i = +el.dataset.edu;
    if (!eduMap[i]) eduMap[i] = Object.assign({}, current.education[i] || {degree:'',institution:''});
    eduMap[i][el.dataset.key] = el.value;
  });

  // Experience
  const expEls = document.querySelectorAll('[data-exp]');
  const expMap = {};
  expEls.forEach(el => {
    const i = +el.dataset.exp;
    if (!expMap[i]) expMap[i] = Object.assign({}, current.experience[i] || {title:'',company:'',desc:''});
    expMap[i][el.dataset.key] = el.value;
  });

  return {
    name: get('ep-name'), initials: get('ep-initials'),
    tagline: get('ep-tagline'), bio1: get('ep-bio1'), bio2: get('ep-bio2'),
    cvUrl: get('ep-cv'), copyright: get('ep-copyright'),
    roles: get('ep-roles').split('\n').map(r=>r.trim()).filter(Boolean),
    email: get('ep-email'), phone: get('ep-phone'), location: get('ep-location'),
    github: get('ep-github'), linkedin: get('ep-linkedin'), twitter: get('ep-twitter'),
    stats, skills, projects,
    education: Object.values(eduMap), experience: Object.values(expMap)
  };
}

/* ── Toast notification ───────────────────────────────────────────────── */
function showToast() {
  const t = document.getElementById('editor-toast');
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

/* ── Open / Close ─────────────────────────────────────────────────────── */
function openEditor() {
  const p = loadProfile();
  populateForm(p);
  document.getElementById('editor-overlay').classList.add('open');
  document.getElementById('editor-panel').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeEditor() {
  document.getElementById('editor-overlay').classList.remove('open');
  document.getElementById('editor-panel').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Init ─────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyProfile(loadProfile());
  buildEditor();

  // ── Photo: populate preview when editor opens ─────────────────────────
  const origOpen = openEditor;
  window.openEditor = function() {
    origOpen();
    const saved = loadPhoto();
    const img = document.getElementById('ep-photo-img');
    const ph  = document.getElementById('ep-photo-placeholder');
    if (img && ph) {
      if (saved) { img.src = saved; img.style.display = 'block'; ph.style.display = 'none'; }
      else       { img.style.display = 'none'; ph.style.display = ''; }
    }
    // Clear pending flag
    const inp = document.getElementById('ep-photo-input');
    if (inp) delete inp.dataset.pending;
  };

  document.getElementById('edit-profile-btn').addEventListener('click', window.openEditor);
  document.getElementById('editor-close').addEventListener('click', closeEditor);
  document.getElementById('editor-overlay').addEventListener('click', closeEditor);

  // ── Photo file input ──────────────────────────────────────────────────
  document.addEventListener('change', e => {
    if (e.target.id !== 'ep-photo-input') return;
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert('Photo must be under 2 MB. Try compressing it first.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      const dataUrl = ev.target.result;
      e.target.dataset.pending = dataUrl;
      const img = document.getElementById('ep-photo-img');
      const ph  = document.getElementById('ep-photo-placeholder');
      if (img) { img.src = dataUrl; img.style.display = 'block'; }
      if (ph)  ph.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  // ── Remove photo ──────────────────────────────────────────────────────
  document.addEventListener('click', e => {
    if (e.target.id !== 'ep-remove-photo') return;
    localStorage.removeItem('portfolio_photo');
    const inp = document.getElementById('ep-photo-input');
    if (inp) { inp.value = ''; delete inp.dataset.pending; }
    const img = document.getElementById('ep-photo-img');
    const ph  = document.getElementById('ep-photo-placeholder');
    if (img) { img.src = ''; img.style.display = 'none'; }
    if (ph)  ph.style.display = '';
    // Update live
    const photoEl   = document.getElementById('profile-photo');
    const initialsEl = document.getElementById('profile-initials');
    if (photoEl)   { photoEl.src = ''; photoEl.style.display = 'none'; }
    if (initialsEl) initialsEl.style.display = '';
  });

  // Tab switching
  document.querySelectorAll('.editor-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.editor-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.editor-pane').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`[data-pane="${tab.dataset.tab}"]`).classList.add('active');
    });
  });

  // Add buttons
  document.getElementById('ep-add-skill').addEventListener('click', () => {
    const p = collectForm(); p.skills.push({name:'New Skill',desc:'Description',level:70}); renderSkillFields(p.skills);
  });
  document.getElementById('ep-add-project').addEventListener('click', () => {
    const p = collectForm();
    p.projects.push({num:String(p.projects.length+1).padStart(2,'0'),title:'New Project',desc:'Description',tech:'HTML, CSS',category:'frontend',github:'#',demo:'#'});
    renderProjectFields(p.projects);
  });
  document.getElementById('ep-add-edu').addEventListener('click', () => {
    const p = collectForm(); p.education.push({degree:'Degree Name',institution:'Institution (Year)'}); renderEduFields(p.education);
  });
  document.getElementById('ep-add-exp').addEventListener('click', () => {
    const p = collectForm(); p.experience.push({title:'Job Title',company:'Company (Year)',desc:'Description.'}); renderExpFields(p.experience);
  });

  // Save
  document.getElementById('editor-save').addEventListener('click', () => {
    const data = collectForm();
    saveProfile(data);
    // Commit pending photo
    const inp = document.getElementById('ep-photo-input');
    if (inp && inp.dataset.pending !== undefined && inp.dataset.pending !== '') {
      savePhoto(inp.dataset.pending);
    }
    applyProfile(data);
    showToast();
    closeEditor();
  });

  // Reset
  document.getElementById('editor-reset').addEventListener('click', () => {
    if (confirm('Reset all profile data to defaults?')) {
      localStorage.removeItem('portfolio_profile');
      localStorage.removeItem('portfolio_photo');
      applyProfile(DEFAULT);
      populateForm(DEFAULT);
      showToast();
      closeEditor();
    }
  });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeEditor(); });
});
