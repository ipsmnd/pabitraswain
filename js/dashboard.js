    /* ============================================================
       STATE
    ============================================================ */
    const DEFAULT_PROJECTS = [
      { id: 1, title: 'Travel io', category: 'web', kind: 'Website Design', desc: 'Immersive travel landing page with bold hero typography.', status: 'live', date: '2024-03-12', featured: true },
      { id: 2, title: 'Banking App', category: 'ui', kind: 'UI/UX Design', desc: 'Mobile banking UI with balance, cards and sign-in screens.', status: 'live', date: '2024-01-28', featured: false },
      { id: 3, title: 'Nature App UI', category: 'ui', kind: 'UI/UX Design', desc: 'Colourful illustrated mobile app concept.', status: 'live', date: '2023-11-05', featured: false },
      { id: 4, title: 'Furniture Landing Page', category: 'web', kind: 'Website Design', desc: 'Clean landing page for a furniture collection.', status: 'featured', date: '2023-09-20', featured: true },
      { id: 5, title: 'WebTech Developer', category: 'web', kind: 'Website Design', desc: 'Hero-led developer website with a full-bleed photo.', status: 'live', date: '2023-07-14', featured: false },
      { id: 6, title: 'Baby Car Service', category: 'web', kind: 'Website Design', desc: 'Responsive car service website shown across devices.', status: 'live', date: '2023-05-02', featured: false },
      { id: 7, title: 'Login Portal', category: 'ui', kind: 'UI/UX Design', desc: 'Modern split-card login interface.', status: 'draft', date: '2023-04-18', featured: false }
    ];

    const DEFAULT_TESTIMONIALS = [
      { id: 1, quote: 'Highly satisfied with the final result, thank you!', author: 'Anita Rao', title: 'Verified Client', rating: 5 },
      { id: 2, quote: "I absolutely love the design of this site. It's not only stylish but also very functional — it captures the brand identity perfectly.", author: 'Sonia & Robert', title: 'Studio Founders', rating: 5 },
      { id: 3, quote: 'Prompt and helpful responses to every inquiry! Superb quality, genuinely impressed.', author: 'Matthew Smith', title: 'CEO, NebulaCo', rating: 5 },
      { id: 4, quote: 'Incredible service. Perfectly exceeded expectations.', author: 'Aisha K.', title: 'Client Review', rating: 5 },
      { id: 5, quote: 'Delivered on time with beautiful, pixel-perfect work.', author: 'Rahul M.', title: 'Startup Owner', rating: 4 },
      { id: 6, quote: 'A true professional who understands design and code.', author: 'Priya S.', title: 'Product Manager', rating: 5 }
    ];

    const DEFAULT_SKILLS = [
      { name: 'HTML5 & CSS3', value: 90 },
      { name: 'Photoshop', value: 90 },
      { name: 'Bootstrap', value: 85 },
      { name: 'Figma / JavaScript / jQuery', value: 75 },
      { name: 'Illustrator & JSON', value: 65 },
      { name: 'WordPress', value: 60 }
    ];

    const DEFAULT_EXPERIENCE = [
      { id: 1, title: 'Freshina', period: 'Jun 2022 – Now', type: 'career', desc: 'Web application UI design for a milk & dairy product platform, currently in progress.', tag: 'UI/UX DESIGN' },
      { id: 2, title: 'LSS Security Services', period: 'Apr – May 2023', type: 'career', desc: 'Website design for a fully licensed security company — Taurus Protection Inc.', tag: 'WEBSITE DESIGN' },
      { id: 3, title: 'Tenvents', period: 'Jul 2022 – Aug 2023', type: 'career', desc: 'UI/UX design for an event management company based in Bhubaneswar.', tag: 'UI/UX DESIGN' },
      { id: 4, title: 'AKS Fast Food & Restaurant', period: 'Mar 2023', type: 'career', desc: 'Website design showcasing culinary offerings in a warm, inviting ambiance.', tag: 'WEBSITE DESIGN' },
      { id: 5, title: 'Smartshopee', period: 'May – Oct 2022', type: 'career', desc: 'E-commerce website UI design and development.', tag: 'WEBSITE DESIGN' },
      { id: 6, title: 'BCA, Berhampur University', period: '2016–2019', type: 'education', desc: "Bachelor's in Computer Application.", tag: '' },
      { id: 7, title: '+2 Science, Odisha', period: '2014-2016', type: 'education', desc: '', tag: '' },
      { id: 8, title: 'Raghunatha High School', period: '2004–2014', type: 'education', desc: '', tag: '' }
    ];

    const DEFAULT_MESSAGES = [
      { id: 1, name: 'Rohit Sharma', email: 'rohit@example.com', subject: 'Website redesign inquiry', body: 'Hi Pabitra, I came across your portfolio and would love to discuss a redesign project for my company. Are you available next week?', date: '2026-10-18', read: false },
      { id: 2, name: 'Emma Wilson', email: 'emma@designco.com', subject: 'Collaboration opportunity', body: 'We are a design agency looking for a frontend developer to partner with on ongoing projects. Would you be open to a call?', date: '2026-10-16', read: false },
      { id: 3, name: 'Arjun Mehta', email: 'arjun@startup.io', subject: 'Landing page quote', body: 'Need a landing page for our SaaS product. Could you share your availability and rates?', date: '2026-10-14', read: false }
    ];

    const DEFAULT_TAGS = 'Liquid Glass UI, Bento Grid UI, Spatial UI Design, Claymorphism, Neomorphism, Glassmorphism, Skeuomorphism, minimalism, maximalism, Brutalism';

    /* -------- load / save state -------- */
    const STORAGE_KEY = 'ps_dashboard_v1';

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) { /* ignore */ }
      return null;
    }

    function saveState() {
      const state = {
        projects: S.projects,
        testimonials: S.testimonials,
        skills: S.skills,
        experience: S.experience,
        messages: S.messages,
        tags: S.tags,
        profile: S.profile,
        settings: S.settings
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) { /* ignore */ }
    }

    const saved = loadState();

    const S = {
      projects: saved?.projects || JSON.parse(JSON.stringify(DEFAULT_PROJECTS)),
      testimonials: saved?.testimonials || JSON.parse(JSON.stringify(DEFAULT_TESTIMONIALS)),
      skills: saved?.skills || JSON.parse(JSON.stringify(DEFAULT_SKILLS)),
      experience: saved?.experience || JSON.parse(JSON.stringify(DEFAULT_EXPERIENCE)),
      messages: saved?.messages || JSON.parse(JSON.stringify(DEFAULT_MESSAGES)),
      tags: saved?.tags || DEFAULT_TAGS,
      profile: saved?.profile || {
        name: 'Pabitra Swain',
        role: 'Frontend Development',
        email: 'ipsmnd3979@gmail.com',
        phone: '+9 7609050022',
        bio: 'I bridge the gap between aesthetic design and robust functionality. With 3.5+ years of experience in full-stack web development, I transform complex ideas into intuitive, high-performance digital experiences.',
        years: '3.5',
        projects: '10',
        social: 'Facebook, Instagram, LinkedIn, Twitter'
      },
      settings: saved?.settings || {
        dark: true,
        filters: true,
        carousel: true,
        available: true,
        stars: true
      }
    };

    let projectFilter = 'all';
    let projectFilter2 = 'all';
    let searchTerm = '';
    let searchTerm2 = '';
    let editingProjectId = null;
    let editingTestimonialId = null;
    let editingExperienceId = null;

    /* ============================================================
       HELPERS
    ============================================================ */
    const $ = s => document.querySelector(s);
    const $$ = s => [...document.querySelectorAll(s)];

    function esc(str) {
      const d = document.createElement('div');
      d.textContent = str ?? '';
      return d.innerHTML;
    }

    function fmtDate(d) {
      if (!d) return '—';
      try {
        return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      } catch (e) { return d; }
    }

    function toast(msg) {
      const t = $('#toast');
      $('#toastMsg').textContent = msg;
      t.classList.add('show');
      clearTimeout(toast._t);
      toast._t = setTimeout(() => t.classList.remove('show'), 2400);
    }

    /* ============================================================
       RENDER: PROJECTS
    ============================================================ */
    function projectStatusChip(status) {
      const map = {
        live: ['chip live', 'Live'],
        draft: ['chip draft', 'Draft'],
        featured: ['chip featured', '★ Featured']
      };
      const [cls, label] = map[status] || map.draft;
      return `<span class="${cls}">${label}</span>`;
    }

    function renderProjectRows(filter, term) {
      let list = S.projects.filter(p => {
        const matchCat = filter === 'all' || p.category === filter;
        const q = term.trim().toLowerCase();
        const matchQ = !q || p.title.toLowerCase().includes(q) || p.kind.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      if (!list.length) {
        return `<tr><td colspan="5">
          <div class="empty">
            <div class="big-ico">📁</div>
            <h4>No projects found</h4>
            <p>Try a different filter or add a new project.</p>
          </div>
        </td></tr>`;
      }

      return list.map(p => `
        <tr>
          <td>
            <div class="cell-title">
              <div class="thumb" style="display:grid;place-items:center;font-size:11px;font-weight:800;color:var(--ac);background:linear-gradient(135deg,var(--surface-3),var(--surface-2))">${esc(p.title.slice(0, 2).toUpperCase())}</div>
              <div>
                <b>${esc(p.title)}</b>
                <small>${esc(p.kind)}</small>
              </div>
            </div>
          </td>
          <td><span class="chip ${p.category}">${p.category === 'web' ? 'Website' : 'UI/UX'}</span></td>
          <td>${projectStatusChip(p.status)}</td>
          <td style="color:var(--mut);white-space:nowrap">${fmtDate(p.date)}</td>
          <td>
            <div class="row-actions">
              <button class="icon-btn" title="Edit" onclick="editProject(${p.id})">✎</button>
              <button class="icon-btn del" title="Delete" onclick="deleteProject(${p.id})">🗑</button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    function renderProjects() {
      const html = renderProjectRows(projectFilter, searchTerm);
      const html2 = renderProjectRows(projectFilter2, searchTerm2);
      const t1 = $('#projectTableBody');
      const t2 = $('#projectTableBody2');
      if (t1) t1.innerHTML = html;
      if (t2) t2.innerHTML = html2;

      $('#badgeProjects').textContent = S.projects.length;
      $('#statProjects').textContent = S.projects.length;
    }

    /* ============================================================
       RENDER: TESTIMONIALS
    ============================================================ */
    function stars(n) {
      return '★'.repeat(n) + '☆'.repeat(5 - n);
    }

    function renderTestimonials() {
      const tb = $('#testimonialTableBody');
      if (tb) {
        if (!S.testimonials.length) {
          tb.innerHTML = `<tr><td colspan="4"><div class="empty"><div class="big-ico">❝</div><h4>No testimonials yet</h4><p>Add your first client review.</p></div></td></tr>`;
        } else {
          tb.innerHTML = S.testimonials.map(t => `
            <tr>
              <td style="max-width:420px">
                <div style="font-size:12.5px;color:var(--tx)">"${esc(t.quote)}"</div>
              </td>
              <td>
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="avatar" style="width:30px;height:30px;font-size:11px">${esc((t.author || '?').charAt(0))}</div>
                  <div>
                    <b style="display:block;font-size:12.5px">${esc(t.author)}</b>
                    <small style="color:var(--mut);font-size:10.5px">${esc(t.title || '')}</small>
                  </div>
                </div>
              </td>
              <td><span class="star-rating">${stars(t.rating || 5)}</span></td>
              <td>
                <div class="row-actions">
                  <button class="icon-btn" title="Edit" onclick="editTestimonial(${t.id})">✎</button>
                  <button class="icon-btn del" title="Delete" onclick="deleteTestimonial(${t.id})">🗑</button>
                </div>
              </td>
            </tr>
          `).join('');
        }
      }

      $('#badgeTestimonials').textContent = S.testimonials.length;
      $('#statTestimonials').textContent = S.testimonials.length;

      // recent testimonials in overview
      const rt = $('#recentTestimonials');
      if (rt) {
        const recent = [...S.testimonials].slice(-3).reverse();
        if (!recent.length) {
          rt.innerHTML = `<div class="empty"><p>No testimonials yet.</p></div>`;
        } else {
          rt.innerHTML = recent.map(t => `
            <div style="display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--bd)">
              <div class="avatar" style="width:34px;height:34px;font-size:12px;flex-shrink:0">${esc((t.author || '?').charAt(0))}</div>
              <div style="min-width:0">
                <div style="font-size:12px;color:var(--tx);margin-bottom:2px">"${esc(t.quote.length > 90 ? t.quote.slice(0, 90) + '…' : t.quote)}"</div>
                <div style="font-size:10.5px;color:var(--mut)">${esc(t.author)} · <span class="star-rating">${stars(t.rating || 5)}</span></div>
              </div>
            </div>
          `).join('');
        }
      }
    }

    /* ============================================================
       RENDER: SKILLS
    ============================================================ */
    function renderSkills() {
      const ed = $('#skillsEditor');
      if (ed) {
        ed.innerHTML = S.skills.map((s, i) => `
          <div class="skill-row">
            <label>${esc(s.name)}</label>
            <div class="bar-editor">
              <input type="range" min="0" max="100" value="${s.value}" oninput="updateSkill(${i}, this.value)">
              <span class="pct" id="skillPct${i}">${s.value}%</span>
            </div>
            <div></div>
            <button class="icon-btn del" title="Remove" onclick="removeSkill(${i})">🗑</button>
          </div>
        `).join('');
      }

      const ov = $('#skillsOverview');
      if (ov) {
        ov.innerHTML = S.skills.map(s => `
          <div style="margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;margin-bottom:5px">
              <span>${esc(s.name)}</span><span style="color:var(--ac)">${s.value}%</span>
            </div>
            <div style="height:5px;border-radius:5px;background:var(--surface-3);overflow:hidden">
              <div style="height:100%;width:${s.value}%;border-radius:5px;background:linear-gradient(90deg,#2f8bff,#22d3ee);transition:width .6s"></div>
            </div>
          </div>
        `).join('');
      }
    }

    function updateSkill(i, val) {
      S.skills[i].value = Number(val);
      $('#skillPct' + i).textContent = val + '%';
      saveState();
    }

    function removeSkill(i) {
      S.skills.splice(i, 1);
      renderSkills();
      saveState();
      toast('Skill removed');
    }

    function saveSkills() {
      saveState();
      renderSkills();
      toast('Skills saved to the site');
    }

    function saveTags() {
      S.tags = $('#tagsInput').value;
      saveState();
      toast('Technology tags updated');
    }

    /* ============================================================
       RENDER: EXPERIENCE
    ============================================================ */
    function renderExperience() {
      const tb = $('#experienceTableBody');
      if (!tb) return;
      if (!S.experience.length) {
        tb.innerHTML = `<tr><td colspan="4"><div class="empty"><div class="big-ico">◷</div><h4>No timeline items</h4><p>Add your first experience or education entry.</p></div></td></tr>`;
        return;
      }
      tb.innerHTML = S.experience.map(e => `
        <tr>
          <td><b style="font-size:12.5px">${esc(e.title)}</b><div style="color:var(--mut);font-size:11px">${esc(e.desc || '')}</div></td>
          <td style="white-space:nowrap;color:var(--mut);font-size:12px">${esc(e.period)}</td>
          <td><span class="chip ${e.type === 'career' ? 'web' : 'ui'}">${e.type === 'career' ? 'Career' : 'Education'}</span></td>
          <td>
            <div class="row-actions">
              <button class="icon-btn" title="Edit" onclick="editExperience(${e.id})">✎</button>
              <button class="icon-btn del" title="Delete" onclick="deleteExperience(${e.id})">🗑</button>
            </div>
          </td>
        </tr>
      `).join('');
    }

    /* ============================================================
       RENDER: MESSAGES
    ============================================================ */
    function renderMessages() {
      const list = $('#messagesList');
      if (!list) return;
      if (!S.messages.length) {
        list.innerHTML = `<div class="empty"><div class="big-ico">✉</div><h4>Inbox zero!</h4><p>No messages right now.</p></div>`;
        $('#badgeMessages').textContent = '0';
        return;
      }
      const unread = S.messages.filter(m => !m.read).length;
      $('#badgeMessages').textContent = unread;

      list.innerHTML = S.messages.map(m => `
        <div style="display:flex;gap:14px;padding:16px;border:1px solid var(--bd);border-radius:14px;background:${m.read ? 'var(--surface-2)' : 'var(--surface-3)'};transition:.2s">
          <div class="avatar" style="width:38px;height:38px;font-size:13px;flex-shrink:0">${esc(m.name.charAt(0))}</div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <div>
                <b style="font-size:13px">${esc(m.name)}</b>
                <span style="color:var(--mut);font-size:11.5px;margin-left:8px">${esc(m.email)}</span>
              </div>
              <small style="color:var(--mut);font-size:10.5px">${fmtDate(m.date)}</small>
            </div>
            <div style="font-weight:600;font-size:12.5px;margin:4px 0 2px">${esc(m.subject)}</div>
            <p style="color:var(--mut);font-size:12px;line-height:1.55">${esc(m.body)}</p>
            <div style="margin-top:10px;display:flex;gap:8px">
              <button class="btn btn-sm" onclick="toggleRead(${m.id})">${m.read ? 'Mark unread' : 'Mark read'}</button>
              <button class="btn btn-sm btn-danger" onclick="deleteMessage(${m.id})">Delete</button>
            </div>
          </div>
        </div>
      `).join('');
    }

    function toggleRead(id) {
      const m = S.messages.find(x => x.id === id);
      if (m) { m.read = !m.read; renderMessages(); saveState(); }
    }

    function deleteMessage(id) {
      S.messages = S.messages.filter(x => x.id !== id);
      renderMessages();
      saveState();
      toast('Message deleted');
    }

    function markAllRead() {
      S.messages.forEach(m => m.read = true);
      renderMessages();
      saveState();
      toast('All messages marked read');
    }

    /* ============================================================
       RENDER: ANALYTICS
    ============================================================ */
    function renderAnalytics() {
      const sources = [
        { name: 'Organic Search', pct: 48, color: 'var(--ac)' },
        { name: 'Direct', pct: 26, color: 'var(--ac2)' },
        { name: 'Social Media', pct: 16, color: 'var(--cy)' },
        { name: 'Referral', pct: 10, color: 'var(--green)' }
      ];
      const tc = $('#trafficChart');
      if (tc) {
        tc.innerHTML = sources.map(s => `
          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:6px">
              <span>${s.name}</span><span style="color:${s.color}">${s.pct}%</span>
            </div>
            <div style="height:8px;border-radius:8px;background:var(--surface-3);overflow:hidden">
              <div style="height:100%;width:${s.pct}%;border-radius:8px;background:${s.color};transition:width .8s"></div>
            </div>
          </div>
        `).join('');
      }

      const pages = [
        { path: '/', views: '6,204', time: '3m 12s', bounce: '38%' },
        { path: '/#projects', views: '3,118', time: '4m 02s', bounce: '29%' },
        { path: '/#about', views: '1,942', time: '2m 44s', bounce: '44%' },
        { path: '/#contact', views: '1,120', time: '1m 58s', bounce: '52%' }
      ];
      const tp = $('#topPagesBody');
      if (tp) {
        tp.innerHTML = pages.map(p => `
          <tr>
            <td><b style="font-size:12.5px">${p.path}</b></td>
            <td>${p.views}</td>
            <td style="color:var(--mut)">${p.time}</td>
            <td><span class="chip ${Number(p.bounce.replace('%', '')) > 45 ? 'draft' : 'live'}">${p.bounce}</span></td>
          </tr>
        `).join('');
      }
    }

    /* ============================================================
       VIEW SWITCHING
    ============================================================ */
    const TITLES = {
      overview: ['Dashboard Overview', "Welcome back, Pabitra. Here's what's happening today."],
      analytics: ['Analytics', 'Traffic, engagement and page performance.'],
      projects: ['Projects', 'Manage the projects shown in your gallery.'],
      testimonials: ['Testimonials', 'Manage the client reviews in your carousel.'],
      skills: ['Skills', 'Adjust the proficiency bars displayed on your site.'],
      experience: ['Experience', 'Manage your career and education timeline.'],
      profile: ['Profile', 'Update your personal information.'],
      settings: ['Settings', 'Configure how the site behaves.'],
      messages: ['Messages', 'Inbox from your contact form.']
    };

    function switchView(name) {
      $$('.view').forEach(v => v.classList.remove('active'));
      const v = $('#view-' + name);
      if (v) v.classList.add('active');

      $$('aside a[data-view]').forEach(a => a.classList.toggle('active', a.dataset.view === name));

      const [t, s] = TITLES[name] || TITLES.overview;
      $('#pageTitle').textContent = t;
      $('#pageSub').textContent = s;

      // close mobile sidebar
      $('#sidebar').classList.remove('open');
      $('#overlay').classList.remove('show');

      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    $$('aside a[data-view]').forEach(a => {
      a.addEventListener('click', () => switchView(a.dataset.view));
    });

    /* ============================================================
       MODALS
    ============================================================ */
    function openModal(id) { $('#' + id).classList.add('show'); }
    function closeModal(id) { $('#' + id).classList.remove('show'); }

    $('#quickAddBtn').onclick = () => openProjectModal();

    /* ---------- project modal ---------- */
    function openProjectModal(id) {
      editingProjectId = id || null;
      const p = id ? S.projects.find(x => x.id === id) : null;
      $('#projectModalTitle').textContent = p ? 'Edit Project' : 'New Project';
      $('#pmTitle').value = p?.title || '';
      $('#pmCategory').value = p?.category || 'web';
      $('#pmKind').value = p?.kind || 'Website Design';
      $('#pmDesc').value = p?.desc || '';
      $('#pmStatus').value = p?.status || 'live';
      $('#pmDate').value = p?.date || new Date().toISOString().slice(0, 10);
      openModal('projectModal');
      setTimeout(() => $('#pmTitle').focus(), 100);
    }

    function editProject(id) { openProjectModal(id); }

    function saveProject() {
      const title = $('#pmTitle').value.trim();
      if (!title) { toast('Please enter a project title'); return; }
      const data = {
        title,
        category: $('#pmCategory').value,
        kind: $('#pmKind').value.trim() || 'Website Design',
        desc: $('#pmDesc').value.trim(),
        status: $('#pmStatus').value,
        date: $('#pmDate').value,
        featured: $('#pmStatus').value === 'featured'
      };
      if (editingProjectId) {
        const p = S.projects.find(x => x.id === editingProjectId);
        Object.assign(p, data);
        toast('Project updated');
      } else {
        const id = Math.max(0, ...S.projects.map(p => p.id)) + 1;
        S.projects.push({ id, ...data });
        toast('Project added');
      }
      saveState();
      renderProjects();
      closeModal('projectModal');
    }

    function deleteProject(id) {
      if (!confirm('Delete this project? This cannot be undone.')) return;
      S.projects = S.projects.filter(p => p.id !== id);
      saveState();
      renderProjects();
      toast('Project deleted');
    }

    /* ---------- testimonial modal ---------- */
    function openTestimonialModal(id) {
      editingTestimonialId = id || null;
      const t = id ? S.testimonials.find(x => x.id === id) : null;
      $('#testimonialModalTitle').textContent = t ? 'Edit Testimonial' : 'New Testimonial';
      $('#tmQuote').value = t?.quote || '';
      $('#tmAuthor').value = t?.author || '';
      $('#tmTitle').value = t?.title || '';
      $('#tmRating').value = t?.rating || 5;
      openModal('testimonialModal');
      setTimeout(() => $('#tmQuote').focus(), 100);
    }

    function editTestimonial(id) { openTestimonialModal(id); }

    function saveTestimonial() {
      const quote = $('#tmQuote').value.trim();
      const author = $('#tmAuthor').value.trim();
      if (!quote || !author) { toast('Quote and author are required'); return; }
      const data = {
        quote,
        author,
        title: $('#tmTitle').value.trim(),
        rating: Number($('#tmRating').value)
      };
      if (editingTestimonialId) {
        const t = S.testimonials.find(x => x.id === editingTestimonialId);
        Object.assign(t, data);
        toast('Testimonial updated');
      } else {
        const id = Math.max(0, ...S.testimonials.map(t => t.id)) + 1;
        S.testimonials.push({ id, ...data });
        toast('Testimonial added');
      }
      saveState();
      renderTestimonials();
      closeModal('testimonialModal');
    }

    function deleteTestimonial(id) {
      if (!confirm('Delete this testimonial?')) return;
      S.testimonials = S.testimonials.filter(t => t.id !== id);
      saveState();
      renderTestimonials();
      toast('Testimonial deleted');
    }

    /* ---------- experience modal ---------- */
    function openExperienceModal(id) {
      editingExperienceId = id || null;
      const e = id ? S.experience.find(x => x.id === id) : null;
      $('#experienceModalTitle').textContent = e ? 'Edit Timeline Item' : 'Add Timeline Item';
      $('#emTitle').value = e?.title || '';
      $('#emPeriod').value = e?.period || '';
      $('#emType').value = e?.type || 'career';
      $('#emDesc').value = e?.desc || '';
      $('#emTag').value = e?.tag || '';
      openModal('experienceModal');
      setTimeout(() => $('#emTitle').focus(), 100);
    }

    function editExperience(id) { openExperienceModal(id); }

    function saveExperience() {
      const title = $('#emTitle').value.trim();
      if (!title) { toast('Please enter a title'); return; }
      const data = {
        title,
        period: $('#emPeriod').value.trim(),
        type: $('#emType').value,
        desc: $('#emDesc').value.trim(),
        tag: $('#emTag').value.trim()
      };
      if (editingExperienceId) {
        const e = S.experience.find(x => x.id === editingExperienceId);
        Object.assign(e, data);
        toast('Timeline item updated');
      } else {
        const id = Math.max(0, ...S.experience.map(e => e.id)) + 1;
        S.experience.push({ id, ...data });
        toast('Timeline item added');
      }
      saveState();
      renderExperience();
      closeModal('experienceModal');
    }

    function deleteExperience(id) {
      if (!confirm('Delete this timeline item?')) return;
      S.experience = S.experience.filter(e => e.id !== id);
      saveState();
      renderExperience();
      toast('Timeline item deleted');
    }

    /* ============================================================
       PROFILE + SETTINGS
    ============================================================ */
    function fillProfileForm() {
      $('#profName').value = S.profile.name;
      $('#profRole').value = S.profile.role;
      $('#profEmail').value = S.profile.email;
      $('#profPhone').value = S.profile.phone;
      $('#profBio').value = S.profile.bio;
      $('#profYears').value = S.profile.years;
      $('#profProjects').value = S.profile.projects;
      $('#profSocial').value = S.profile.social;
    }

    function saveProfile() {
      S.profile = {
        name: $('#profName').value.trim(),
        role: $('#profRole').value.trim(),
        email: $('#profEmail').value.trim(),
        phone: $('#profPhone').value.trim(),
        bio: $('#profBio').value.trim(),
        years: $('#profYears').value.trim(),
        projects: $('#profProjects').value.trim(),
        social: $('#profSocial').value.trim()
      };
      saveState();
      toast('Profile saved');
    }

    function applySettingsToUI() {
      $('#settingTheme').checked = S.settings.dark;
      $('#settingFilters').checked = S.settings.filters;
      $('#settingCarousel').checked = S.settings.carousel;
      $('#settingAvailable').checked = S.settings.available;
      $('#settingStars').checked = S.settings.stars;
      document.documentElement.dataset.theme = S.settings.dark ? 'dark' : 'light';
      $('#themeToggle').textContent = S.settings.dark ? '☾' : '☀';
    }

    function syncSettings() {
      S.settings.dark = $('#settingTheme').checked;
      S.settings.filters = $('#settingFilters').checked;
      S.settings.carousel = $('#settingCarousel').checked;
      S.settings.available = $('#settingAvailable').checked;
      S.settings.stars = $('#settingStars').checked;
      saveState();
    }

    ['settingTheme', 'settingFilters', 'settingCarousel', 'settingAvailable', 'settingStars'].forEach(id => {
      $('#' + id).addEventListener('change', () => {
        syncSettings();
        applySettingsToUI();
        toast('Setting updated');
      });
    });

    function resetData() {
      if (!confirm('Reset all dashboard data to defaults? This cannot be undone.')) return;
      S.projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
      S.testimonials = JSON.parse(JSON.stringify(DEFAULT_TESTIMONIALS));
      S.skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
      S.experience = JSON.parse(JSON.stringify(DEFAULT_EXPERIENCE));
      S.messages = JSON.parse(JSON.stringify(DEFAULT_MESSAGES));
      S.tags = DEFAULT_TAGS;
      S.profile = {
        name: 'Pabitra Swain',
        role: 'Frontend Development',
        email: 'ipsmnd3979@gmail.com',
        phone: '+9 7609050022',
        bio: 'I bridge the gap between aesthetic design and robust functionality. With 3.5+ years of experience in full-stack web development, I transform complex ideas into intuitive, high-performance digital experiences.',
        years: '3.5',
        projects: '10',
        social: 'Facebook, Instagram, LinkedIn, Twitter'
      };
      S.settings = { dark: true, filters: true, carousel: true, available: true, stars: true };
      saveState();
      renderAll();
      fillProfileForm();
      applySettingsToUI();
      $('#tagsInput').value = S.tags;
      toast('All data reset to defaults');
    }

    /* ============================================================
       SEARCH + FILTERS
    ============================================================ */
    $('#searchProjects').addEventListener('input', e => {
      searchTerm = e.target.value;
      renderProjects();
    });

    $('#searchProjects2').addEventListener('input', e => {
      searchTerm2 = e.target.value;
      renderProjects();
    });

    function bindFilterTabs(container, setter) {
      container.querySelectorAll('button').forEach(b => {
        b.addEventListener('click', () => {
          container.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
          setter(b.dataset.f);
          renderProjects();
        });
      });
    }

    bindFilterTabs($('#projectFilterTabs'), f => projectFilter = f);
    bindFilterTabs($('#projectFilterTabs2'), f => projectFilter2 = f);

    /* ============================================================
       THEME TOGGLE
    ============================================================ */
    $('#themeToggle').onclick = () => {
      S.settings.dark = !S.settings.dark;
      saveState();
      applySettingsToUI();
      toast(S.settings.dark ? 'Dark theme on' : 'Light theme on');
    };

    /* ============================================================
       MOBILE SIDEBAR
    ============================================================ */
    $('#menuBtn').onclick = () => {
      $('#sidebar').classList.add('open');
      $('#overlay').classList.add('show');
    };

    $('#overlay').onclick = () => {
      $('#sidebar').classList.remove('open');
      $('#overlay').classList.remove('show');
    };

    /* ============================================================
       INIT
    ============================================================ */
    function renderAll() {
      renderProjects();
      renderTestimonials();
      renderSkills();
      renderExperience();
      renderMessages();
      renderAnalytics();
    }

    fillProfileForm();
    applySettingsToUI();
    $('#tagsInput').value = S.tags;
    renderAll();
    switchView('overview');
