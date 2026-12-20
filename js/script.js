        const $ = s => document.querySelector(s);
        // stars
        const cv = $('#stars'), cx = cv.getContext('2d'); let S = [];
        function rs() { cv.width = innerWidth; cv.height = innerHeight; S = Array.from({ length: 110 }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.3 + .2, p: Math.random() * 6, v: Math.random() * .15 + .03 })) }
        rs(); addEventListener('resize', rs);
        (function f(t) { cx.clearRect(0, 0, cv.width, cv.height); const lt = document.documentElement.dataset.theme === 'light'; S.forEach(s => { s.y -= s.v; if (s.y < 0) s.y = cv.height; cx.globalAlpha = lt ? .15 : .3 + .6 * Math.abs(Math.sin(t / 900 + s.p)); cx.fillStyle = lt ? '#4a5aa8' : '#cfd8ff'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 7); cx.fill() }); requestAnimationFrame(f) })(0);
        addEventListener('pointermove', e => { const g = $('#glow'); g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px' });
        // theme
        $('#tg').onclick = () => { const d = document.documentElement, l = d.dataset.theme === 'dark'; d.dataset.theme = l ? 'light' : 'dark'; $('#tg').textContent = l ? '☀' : '☾' };
        // typed role
        const roles = ['Frontend Development', 'UI/UX Design', 'WordPress Builds']; let ri = 0, ci = roles[0].length, del = true;
        (function ty() { const w = roles[ri]; $('#ty').textContent = w.slice(0, ci); let d = del ? 45 : 90; if (!del && ci === w.length) { del = true; d = 2200 } else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 300 } else ci += del ? -1 : 1; setTimeout(ty, d) })();
        // marquee
        const ch = ['HTML5 & CSS3', 'JavaScript', 'Figma', 'WordPress', 'Bootstrap', 'Photoshop', 'Glassmorphism UI', 'Bento Grid Design'];
        $('#mt').innerHTML = [...ch, ...ch].map(c => `<span>${c}</span>`).join('');
        // counters + reveal + bars
        function cnt(e) { const n = +e.dataset.n, s = e.dataset.s || '', t0 = performance.now(); (function u(t) { const p = Math.min((t - t0) / 1600, 1), v = n * (1 - Math.pow(1 - p, 3)); e.textContent = (n % 1 ? v.toFixed(1) : Math.round(v)) + s; if (p < 1) requestAnimationFrame(u) })(t0) }
        cnt(document.querySelector('.yrs b'));
        const io = new IntersectionObserver(es => es.forEach(x => { if (!x.isIntersecting) return; const e = x.target; e.classList.add('in'); e.querySelectorAll('[data-w]').forEach(b => b.style.width = b.dataset.w + '%'); e.querySelectorAll('[data-n]').forEach(cnt); e.querySelectorAll('.it').forEach((i, k) => i.style.transitionDelay = k * .15 + 's'); io.unobserve(e) }), { threshold: .15 });
        document.querySelectorAll('.rv').forEach(e => io.observe(e));
        // tilt
        document.querySelectorAll('.card,.sv').forEach(c => { c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; if (c.classList.contains('rv') && !c.classList.contains('in')) return; c.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)` }); c.addEventListener('pointerleave', () => c.style.transform = '') });
        // testimonials
        const T = [['Highly satisfied with the final result, thank you!', 'Anita Rao', 'Verified Client'], ['I absolutely love the design of this site. It\'s not only stylish but also very functional — it captures the brand identity perfectly.', 'Sonia & Robert', 'Studio Founders'], ['Prompt and helpful responses to every inquiry! Superb quality, genuinely impressed.', 'Matthew Smith', 'CEO, NebulaCo'], ['Incredible service. Perfectly exceeded expectations.', 'Aisha K.', 'Client Review'], ['Delivered on time with beautiful, pixel-perfect work.', 'Rahul M.', 'Startup Owner'], ['A true professional who understands design and code.', 'Priya S.', 'Product Manager']];
        $('#tk').innerHTML = T.map(t => `<div class="tc"><div class="q">❝</div><div class="s">★★★★★</div><p style="margin-top:8px">${t[0]}</p><div class="au"><i></i><div>${t[1]}<small>${t[2]}</small></div></div></div>`).join('');
        let ti = 0; const tm = () => innerWidth < 860 ? T.length - 1 : T.length - 3;
        $('#dt').innerHTML = T.map((_, i) => `<b data-i="${i}"></b>`).join('');
        function tr() { ti = Math.max(0, Math.min(ti, tm())); const c = $('.tc'); $('#tk').style.transform = `translateX(${-ti * (c.offsetWidth + 22)}px)`; document.querySelectorAll('#dt b').forEach((b, i) => b.classList.toggle('on', i === ti)) }
        $('#tn').onclick = () => { ti = ti >= tm() ? 0 : ti + 1; tr() }; $('#tp').onclick = () => { ti = ti <= 0 ? tm() : ti - 1; tr() }; document.querySelectorAll('#dt b').forEach(b => b.onclick = () => { ti = +b.dataset.i; tr() }); tr(); setInterval(() => $('#tn').click(), 4500); addEventListener('resize', tr);
        // touch swipe + mobile menu
        function swp(el, fn) { let x = null; el.addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true }); el.addEventListener('touchend', e => { if (x === null) return; const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 40) fn(d < 0 ? 1 : -1); x = null }) }
        swp($('.tv'), d => d > 0 ? $('#tn').click() : $('#tp').click());
        const nv = $('nav'); $('#bg').onclick = () => { nv.classList.toggle('open'); $('#bg').textContent = nv.classList.contains('open') ? '✕' : '☰' };
        nv.querySelectorAll('ul a').forEach(a => a.addEventListener('click', () => { nv.classList.remove('open'); $('#bg').textContent = '☰' }));
        // works gallery
        const cards = [...document.querySelectorAll('.pj')], lb = $('#lb'); let vis = cards, li = 0;
        document.querySelectorAll('#flt button').forEach(b => b.onclick = () => { document.querySelectorAll('#flt button').forEach(x => x.classList.toggle('on', x === b)); const f = b.dataset.f; vis = cards.filter(c => f === 'all' || c.dataset.c === f); cards.forEach(c => { if (vis.includes(c)) { c.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => c.classList.remove('off'))) } else { c.classList.add('off'); setTimeout(() => { if (c.classList.contains('off')) c.hidden = true }, 400) } }) });
        function sh(i) { li = (i + vis.length) % vis.length; const c = vis[li], im = $('#lbi'); im.src = c.querySelector('img').src; im.alt = c.dataset.t; $('#lbc').textContent = c.dataset.k; $('#lbt').textContent = c.dataset.t; $('#lbd').textContent = c.dataset.d; $('#lbk').textContent = (li + 1) + ' / ' + vis.length; im.classList.remove('an'); void im.offsetWidth; im.classList.add('an') }
        function opn(c) { li = vis.indexOf(c); sh(li); lb.classList.add('show'); document.body.style.overflow = 'hidden' }
        function cls() { lb.classList.remove('show'); document.body.style.overflow = '' }
        cards.forEach(c => {
            c.onclick = () => opn(c); c.onkeydown = e => { if (e.key === 'Enter') opn(c) };
            c.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.setProperty('--ry', x * 8 + 'deg'); c.style.setProperty('--rx', -y * 8 + 'deg') });
            c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg') })
        });
        $('#lbx').onclick = cls; $('#lbp').onclick = () => sh(li - 1); $('#lbn').onclick = () => sh(li + 1); lb.onclick = e => { if (e.target === lb) cls() };
        addEventListener('keydown', e => { if (!lb.classList.contains('show')) return; if (e.key === 'Escape') cls(); if (e.key === 'ArrowRight') sh(li + 1); if (e.key === 'ArrowLeft') sh(li - 1) });
        swp(lb, d => sh(li + d));
        // nav spy + up
        const ids = ['home', 'about', 'skills', 'projects', 'articles', 'exp', 'contact'];
        addEventListener('scroll', () => { $('#up').classList.toggle('v', scrollY > 500); let c = 'home'; ids.forEach(i => { if ($('#' + i).getBoundingClientRect().top < 200) c = i }); document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + c)) });
        $('#up').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
