/* ============================================================
   ASHISH GUPTA — PORTFOLIO INTERACTIVITY
   1. Mobile navigation & smooth scroll
   2. Live Paint-Coat Accent Switcher (persisted in localStorage)
   3. Hero typewriter role cycler & blueprint orbital canvas
   4. Interactive 3D Fibonacci Skills Globe (drag, hover, filter, click)
   5. Scroll progress, telemetry HUD & timeline progress line
   6. Spotlight cursor cards & magnetic hero CTA buttons
   7. Project filtering & blueprint spec sheet modal
   8. Tabbed Certifications / Leadership panel
   9. One-click copy & validated mailto dispatch form
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast helper ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  };

  /* ---------- Live Paint-Coat Accent Switcher ---------- */
  const swatchBtns = document.querySelectorAll('.swatch-btn');
  const root = document.documentElement;
  let currentAccent = getComputedStyle(root).getPropertyValue('--accent').trim() || '#ff6b35';

  const applyAccent = (hex, ink, name, notify = false) => {
    root.style.setProperty('--accent', hex);
    root.style.setProperty('--accent-ink', ink);
    currentAccent = hex;
    swatchBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.accent === hex));
    try {
      localStorage.setItem('ag-coat', JSON.stringify({ hex, ink, name }));
    } catch (_) { /* ignore storage restrictions */ }
    if (notify) showToast(`Coat switched -> ${name}`);
  };

  try {
    const saved = JSON.parse(localStorage.getItem('ag-coat') || 'null');
    if (saved && saved.hex) applyAccent(saved.hex, saved.ink || '#1a0f08', saved.name || 'Custom', false);
  } catch (_) { /* ignore */ }

  swatchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      applyAccent(btn.dataset.accent, btn.dataset.accentInk, btn.dataset.name, true);
    });
  });

  /* ---------- Mobile Nav Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Smooth Scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Hero Role Cycler ---------- */
  const roleEl = document.getElementById('roleCycler');
  const roles = [
    'Full-Stack Developer',
    'MERN Stack Engineer',
    'React Native App Builder',
    'Java + DSA Learner',
    'Ex-Automotive Paint Engineer'
  ];
  if (roleEl && !prefersReducedMotion) {
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    const tickRole = () => {
      const word = roles[rIdx];
      if (!deleting) {
        cIdx++;
        roleEl.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          return setTimeout(tickRole, 1900);
        }
        setTimeout(tickRole, 60);
      } else {
        cIdx--;
        roleEl.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          return setTimeout(tickRole, 260);
        }
        setTimeout(tickRole, 34);
      }
    };
    setTimeout(tickRole, 2100);
  }

  /* ---------- Hero Blueprint Wireframe Canvas ---------- */
  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas && !prefersReducedMotion) {
    const hCtx = heroCanvas.getContext('2d');
    let hw = 0, hh = 0, hAngle = 0;
    const nodes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035
    }));

    const resizeHero = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = heroCanvas.getBoundingClientRect();
      hw = rect.width;
      hh = rect.height;
      heroCanvas.width = hw * dpr;
      heroCanvas.height = hh * dpr;
      hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeHero();
    window.addEventListener('resize', resizeHero);

    const drawHero = () => {
      hCtx.clearRect(0, 0, hw, hh);
      hAngle += 0.004;

      // Subtle wireframe orbital blueprint on the right side
      const cx = hw * 0.78;
      const cy = hh * 0.44;
      const radius = Math.min(hw, hh) * 0.34;
      if (hw > 700) {
        hCtx.save();
        hCtx.translate(cx, cy);
        for (let ring = 0; ring < 3; ring++) {
          hCtx.beginPath();
          const rx = radius * (0.95 - ring * 0.12);
          const ry = rx * (0.38 + Math.abs(Math.sin(hAngle + ring * 1.1)) * 0.36);
          hCtx.ellipse(0, 0, rx, ry, hAngle * (ring % 2 === 0 ? 1 : -0.7) + ring * 0.8, 0, Math.PI * 2);
          hCtx.strokeStyle = ring === 0 ? `${currentAccent}44` : 'rgba(79, 209, 197, 0.18)';
          hCtx.lineWidth = 1;
          hCtx.stroke();
        }
        // inner crosshair
        hCtx.strokeStyle = 'rgba(150,161,172,0.12)';
        hCtx.beginPath();
        hCtx.moveTo(-radius * 1.1, 0); hCtx.lineTo(radius * 1.1, 0);
        hCtx.moveTo(0, -radius * 1.1); hCtx.lineTo(0, radius * 1.1);
        hCtx.stroke();
        hCtx.restore();
      }

      // Floating blueprint constellation dots
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx; a.y += a.vy;
        if (a.x < 0 || a.x > 1) a.vx *= -1;
        if (a.y < 0 || a.y > 1) a.vy *= -1;
        const ax = a.x * hw, ay = a.y * hh;
        hCtx.fillStyle = 'rgba(150, 161, 172, 0.32)';
        hCtx.beginPath();
        hCtx.arc(ax, ay, 1.5, 0, Math.PI * 2);
        hCtx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x * hw, by = b.y * hh;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < 130) {
            hCtx.strokeStyle = `rgba(79, 209, 197, ${(1 - d / 130) * 0.12})`;
            hCtx.lineWidth = 1;
            hCtx.beginPath();
            hCtx.moveTo(ax, ay);
            hCtx.lineTo(bx, by);
            hCtx.stroke();
          }
        }
      }
      requestAnimationFrame(drawHero);
    };
    requestAnimationFrame(drawHero);
  }

  /* ---------- Interactive 3D Fibonacci Skills Globe ---------- */
  const skillsData = [
    { name: 'C++', cat: 'lang', label: 'Programming Language', desc: 'Core programming logic, OOP fundamentals, and problem-solving foundations.' },
    { name: 'Core Java', cat: 'lang', label: 'Programming Language', desc: 'Object-oriented Java development combined with data structures and algorithms.' },
    { name: 'Python', cat: 'lang', label: 'Programming Language', desc: 'Scripting and analytical workflows explored alongside Jupyter Notebook.' },
    { name: 'Java with DSA', cat: 'lang', label: 'CS Fundamentals', desc: 'Structured problem solving, strengthened at AlgoUniversity Graph Theory & DSA Camp.' },
    { name: 'JavaScript', cat: 'lang', label: 'Language', desc: 'Powers frontend interactivity, async flows, and full-stack Node/Express backends.' },
    { name: 'HTML5', cat: 'lang', label: 'Markup', desc: 'Semantic structure for responsive web applications across internships and projects.' },
    { name: 'CSS3', cat: 'lang', label: 'Styling', desc: 'Flexbox, CSS Grid, media queries, animations, and responsive blueprint layouts.' },
    { name: 'Bootstrap', cat: 'lang', label: 'CSS Framework', desc: 'Rapid responsive UI grids and reusable interface components.' },
    { name: 'Tailwind', cat: 'lang', label: 'CSS Framework', desc: 'Utility-first styling for clean, scalable modern web interfaces.' },
    { name: 'React.js', cat: 'lang', label: 'Frontend Library', desc: 'Used across the MERN Stack Internship (Unified Mentor) and Code Alpha frontend builds for responsive component-driven UIs.' },
    { name: 'React Native', cat: 'lang', label: 'Mobile Framework', desc: 'Built the Food Delivery Mobile App, FullStack Inventory Management App, and Android/iOS models during the Google/EduSkills virtual internship.' },
    { name: 'Node.js', cat: 'lang', label: 'Backend Runtime', desc: 'Built REST APIs and SQL/MongoDB integrations for full-stack internships and web apps.' },
    { name: 'Express.js', cat: 'lang', label: 'Backend Framework', desc: 'Server routing, middleware, and REST APIs connecting frontends to MySQL & MongoDB.' },
    { name: 'Git', cat: 'tools', label: 'Version Control', desc: 'Branching, committing, and tracking project revisions across development builds.' },
    { name: 'GitHub', cat: 'tools', label: 'Code Hosting', desc: 'Repository management and portfolio showcase at github.com/As-ish.' },
    { name: 'Jupyter', cat: 'tools', label: 'Notebook IDE', desc: 'Interactive Python coding, testing snippets, and coursework experimentation.' },
    { name: 'VS Code', cat: 'tools', label: 'Editor', desc: 'Primary IDE for full-stack MERN, React Native, HTML/CSS, and JavaScript builds.' },
    { name: 'Android Studio', cat: 'tools', label: 'Mobile IDE & Emulator', desc: 'Virtual Device Manager (AVD) emulator for testing React Native mobile interfaces.' },
    { name: 'MySQL', cat: 'db', label: 'Relational Database', desc: 'Structured SQL schema integration with Node.js across Google/EduSkills and Unified Mentor internships.' },
    { name: 'MongoDB', cat: 'db', label: 'NoSQL Database', desc: 'Document storage backing the Smart Visa Travel Document Tracker and Smart Wall Paint Visualizer apps.' },
    { name: 'MS Office', cat: 'other', label: 'Productivity', desc: 'Technical documentation, reporting, and quality sheets from engineering & MCA work.' },
    { name: 'REST API', cat: 'other', label: 'Architecture', desc: 'Stateless client-server APIs linking React & React Native UIs to Node/Express backends.' },
    { name: 'Flexbox & Grid', cat: 'other', label: 'CSS Architecture', desc: 'Responsive web & mobile layout systems used across all 4 portfolio projects.' }
  ];

  const catColor = (cat) => {
    if (cat === 'db') return '#4fd1c5';
    if (cat === 'tools') return '#f2b705';
    if (cat === 'other') return '#8c6bff';
    return currentAccent;
  };

  const inspCat = document.getElementById('inspCat');
  const inspDot = document.getElementById('inspDot');
  const inspName = document.getElementById('inspName');
  const inspDesc = document.getElementById('inspDesc');
  const skillInspector = document.getElementById('skillInspector');
  const skillChips = document.querySelectorAll('.skill-chip');
  const skillPills = document.querySelectorAll('.skill-pill');
  const matrixGroups = document.querySelectorAll('.matrix-group');

  let activeSkillName = 'React.js';
  let activeCatFilter = 'all';

  const selectSkill = (skillName) => {
    const info = skillsData.find(s => s.name === skillName);
    if (!info) return;
    activeSkillName = info.name;
    const col = catColor(info.cat);
    if (inspCat) inspCat.textContent = `${info.label} // ${info.cat.toUpperCase()}`;
    if (inspName) inspName.textContent = info.name;
    if (inspDesc) inspDesc.textContent = info.desc;
    if (inspDot) {
      inspDot.style.background = col;
      inspDot.style.boxShadow = `0 0 12px ${col}`;
    }
    if (skillInspector) skillInspector.style.borderLeftColor = col;
    skillChips.forEach(c => c.classList.toggle('active', c.dataset.skill === info.name));
  };

  skillChips.forEach(chip => {
    chip.addEventListener('click', () => selectSkill(chip.dataset.skill));
  });

  skillPills.forEach(pill => {
    pill.addEventListener('click', () => {
      activeCatFilter = pill.dataset.cat;
      skillPills.forEach(p => p.classList.toggle('active', p === pill));
      matrixGroups.forEach(g => {
        g.classList.toggle('dimmed', activeCatFilter !== 'all' && g.dataset.group !== activeCatFilter);
      });
      if (activeCatFilter !== 'all') {
        const firstInCat = skillsData.find(s => s.cat === activeCatFilter);
        if (firstInCat) selectSkill(firstInCat.name);
      }
    });
  });

  const globeCanvas = document.getElementById('skillsGlobe');
  const globeStage = document.getElementById('globeStage');
  const globeCoord = document.getElementById('globeCoord');
  const globePauseBtn = document.getElementById('globePauseBtn');
  const globeResetBtn = document.getElementById('globeResetBtn');

  if (globeCanvas && globeStage) {
    const ctx = globeCanvas.getContext('2d');
    const N = skillsData.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Fibonacci sphere placement so labels are evenly distributed on a 3D globe
    const points = skillsData.map((skill, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...skill,
        bx: Math.cos(theta) * r,
        by: y,
        bz: Math.sin(theta) * r,
        sx: 0, sy: 0, sz: 0, scale: 1
      };
    });

    // Precompute neighbor pairs for faint constellation arcs on the globe surface
    const links = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const dist = Math.hypot(
          points[i].bx - points[j].bx,
          points[i].by - points[j].by,
          points[i].bz - points[j].bz
        );
        if (dist < 0.78) links.push([i, j]);
      }
    }

    let gw = 0, gh = 0;
    let rotX = 0.25, rotY = 0.0;
    let velX = 0, velY = 0.0045;
    let paused = prefersReducedMotion;
    let dragging = false;
    let dragMoved = false;
    let lastX = 0, lastY = 0;
    let hoverIdx = -1;
    let pointerX = -999, pointerY = -999;

    if (globePauseBtn) globePauseBtn.textContent = paused ? 'Resume' : 'Pause';

    const resizeGlobe = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = globeStage.getBoundingClientRect();
      gw = rect.width;
      gh = rect.height;
      globeCanvas.width = gw * dpr;
      globeCanvas.height = gh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeGlobe();
    window.addEventListener('resize', resizeGlobe);

    const project3D = (x, y, z, radius, cx, cy) => {
      // Rotate Y then X
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const fov = 3.1;
      const scale = fov / (fov - z2);
      return {
        sx: cx + x1 * radius * scale,
        sy: cy + y2 * radius * scale,
        sz: z2,
        scale
      };
    };

    const drawWireframeGlobe = (radius, cx, cy) => {
      ctx.save();
      // Outer crisp horizon circle
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.strokeStyle = `${currentAccent}33`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Subtle latitude rings
      const lats = [-0.6, -0.3, 0, 0.3, 0.6];
      lats.forEach(latY => {
        const ringR = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const a = (s / 48) * Math.PI * 2;
          const p = project3D(Math.cos(a) * ringR, latY, Math.sin(a) * ringR, radius, cx, cy);
          if (s === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = latY === 0 ? 'rgba(79, 209, 197, 0.22)' : 'rgba(150, 161, 172, 0.08)';
        ctx.lineWidth = latY === 0 ? 1 : 0.8;
        ctx.stroke();
      });

      // Subtle longitude meridians
      for (let m = 0; m < 6; m++) {
        const lon = (m / 6) * Math.PI;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const a = (s / 48) * Math.PI * 2;
          const x = Math.cos(a) * Math.cos(lon);
          const y = Math.sin(a);
          const z = Math.cos(a) * Math.sin(lon);
          const p = project3D(x, y, z, radius, cx, cy);
          if (s === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = 'rgba(150, 161, 172, 0.08)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      ctx.restore();
    };

    const renderGlobe = () => {
      if (!gw || !gh) return requestAnimationFrame(renderGlobe);
      ctx.clearRect(0, 0, gw, gh);

      const cx = gw / 2;
      const cy = gh / 2;
      const radius = Math.min(gw, gh) * 0.37;

      if (!dragging) {
        if (!paused) {
          const speedMult = hoverIdx >= 0 ? 0.25 : 1;
          rotY += velY * speedMult;
          rotX += velX * speedMult;
          // Gently return spin speed to baseline cruise
          velY += (0.0042 - velY) * 0.025;
          velX *= 0.96;
        } else {
          // Momentum coast even when paused after drag
          rotY += velY * 0.3;
          rotX += velX * 0.3;
          velY *= 0.9;
          velX *= 0.9;
        }
      }

      // 1. Wireframe globe skeleton
      drawWireframeGlobe(radius, cx, cy);

      // 2. Project all skill nodes
      points.forEach(p => {
        const proj = project3D(p.bx, p.by, p.bz, radius, cx, cy);
        p.sx = proj.sx;
        p.sy = proj.sy;
        p.sz = proj.sz;
        p.scale = proj.scale;
      });

      // 3. Draw constellation links between nearby nodes
      ctx.lineWidth = 0.8;
      links.forEach(([i, j]) => {
        const a = points[i], b = points[j];
        const avgZ = (a.sz + b.sz) * 0.5;
        const depthAlpha = Math.max(0.03, ((avgZ + 1) / 2) * 0.16);
        const matchFilter = activeCatFilter === 'all' || (a.cat === activeCatFilter && b.cat === activeCatFilter);
        ctx.strokeStyle = matchFilter
          ? `rgba(79, 209, 197, ${depthAlpha})`
          : `rgba(150, 161, 172, ${depthAlpha * 0.25})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      });

      // 4. Find hovered node (nearest front-facing point)
      hoverIdx = -1;
      let bestDist = 36;
      points.forEach((p, idx) => {
        if (p.sz < -0.25) return;
        const d = Math.hypot(pointerX - p.sx, pointerY - p.sy);
        if (d < bestDist) {
          bestDist = d;
          hoverIdx = idx;
        }
      });
      globeStage.style.cursor = dragging ? 'grabbing' : (hoverIdx >= 0 ? 'pointer' : 'grab');

      // 5. Sort back-to-front (painter's algorithm)
      const order = points.map((p, i) => ({ p, i })).sort((a, b) => a.p.sz - b.p.sz);
      order.forEach(({ p, i }) => {
        const isMatch = activeCatFilter === 'all' || p.cat === activeCatFilter;
        const isSelected = p.name === activeSkillName;
        const isHover = i === hoverIdx;
        const depth = (p.sz + 1) / 2; // 0 (back) -> 1 (front)
        const baseAlpha = isMatch
          ? (depth < 0.45 ? 0.16 + depth * 0.36 : 0.48 + (depth - 0.45) * 0.94)
          : (0.06 + depth * 0.12);
        const col = catColor(p.cat);

        // Glowing node dot
        const dotR = (isSelected || isHover) ? 5.2 * p.scale : (2.2 + depth * 2) * p.scale;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotR, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.globalAlpha = (isSelected || isHover) ? 1 : Math.min(1, baseAlpha);
        ctx.fill();

        if (isSelected || isHover) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, dotR + 5, 0, Math.PI * 2);
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.4;
          ctx.globalAlpha = 0.75;
          ctx.stroke();
        }

        // Skill label with crisp backing pill on front/selected/hovered nodes
        const fontSize = Math.round(((isSelected || isHover) ? 12.5 : 11) * (0.82 + depth * 0.25));
        ctx.font = `${(isSelected || isHover || depth > 0.65) ? '600' : '500'} ${fontSize}px Inter, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        const labelY = p.sy - dotR - 5;

        if (isMatch && (isSelected || isHover || depth > 0.56)) {
          const textW = ctx.measureText(p.name).width;
          const padX = 5;
          const pillH = fontSize + 4;
          ctx.globalAlpha = isSelected || isHover ? 0.92 : 0.76;
          ctx.fillStyle = '#0f141a';
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(p.sx - textW / 2 - padX, labelY - pillH + 1, textW + padX * 2, pillH, 3);
          } else {
            ctx.rect(p.sx - textW / 2 - padX, labelY - pillH + 1, textW + padX * 2, pillH);
          }
          ctx.fill();
        }

        ctx.globalAlpha = (isSelected || isHover) ? 1 : Math.min(1, baseAlpha);
        ctx.fillStyle = (isSelected || isHover) ? '#ffffff' : (isMatch ? '#eef0f3' : '#7b8794');
        ctx.fillText(p.name, p.sx, labelY);
      });
      ctx.globalAlpha = 1;

      // Update live orbital angle readout
      if (globeCoord) {
        const degX = (((rotX * 180) / Math.PI) % 360).toFixed(1);
        const degY = (((rotY * 180) / Math.PI) % 360).toFixed(1);
        globeCoord.textContent = `ORBIT // ${degX}° · ${degY}°`;
      }

      requestAnimationFrame(renderGlobe);
    };
    requestAnimationFrame(renderGlobe);

    // Pointer drag & click interaction (works on desktop mouse + mobile touch)
    const getPos = (e) => {
      const rect = globeStage.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    globeStage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      const pos = getPos(e);
      dragging = true;
      dragMoved = false;
      lastX = pos.x;
      lastY = pos.y;
      globeStage.classList.add('dragging');
      globeStage.setPointerCapture(e.pointerId);
    });

    globeStage.addEventListener('pointermove', (e) => {
      const pos = getPos(e);
      pointerX = pos.x;
      pointerY = pos.y;
      if (!dragging) return;
      const dx = pos.x - lastX;
      const dy = pos.y - lastY;
      if (Math.hypot(dx, dy) > 2) dragMoved = true;
      velY = dx * 0.008;
      velX = dy * 0.008;
      rotY += velY;
      rotX += velX;
      lastX = pos.x;
      lastY = pos.y;
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      globeStage.classList.remove('dragging');
      try { globeStage.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      if (!dragMoved && hoverIdx >= 0) {
        selectSkill(points[hoverIdx].name);
      }
    };
    globeStage.addEventListener('pointerup', endDrag);
    globeStage.addEventListener('pointercancel', endDrag);
    globeStage.addEventListener('pointerleave', () => {
      pointerX = -999; pointerY = -999;
    });

    if (globePauseBtn) {
      globePauseBtn.addEventListener('click', () => {
        paused = !paused;
        globePauseBtn.textContent = paused ? 'Resume' : 'Pause';
      });
    }
    if (globeResetBtn) {
      globeResetBtn.addEventListener('click', () => {
        rotX = 0.25; rotY = 0; velX = 0; velY = 0.0042;
        activeCatFilter = 'all';
        skillPills.forEach(p => p.classList.toggle('active', p.dataset.cat === 'all'));
        matrixGroups.forEach(g => g.classList.remove('dimmed'));
        selectSkill('React.js');
      });
    }
  }

  /* ---------- Spotlight Cursor Cards ---------- */
  document.querySelectorAll('.spotlight-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- Magnetic CTA Buttons ---------- */
  if (!prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- Project Filtering & Spec Sheet Modal ---------- */
  const projectDetails = {
    paint: {
      title: 'E-Commerce (Smart Wall Paint Visualizer)',
      date: 'Jun 2026 – Jul 2026',
      color: '#FF6B35',
      summary: 'A full-stack e-commerce website inspired by my Chemical & Paint Engineering background, built end to end with HTML5, CSS3, JavaScript, Node.js, Express.js, and MongoDB.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      css: ['Flexbox', 'CSS Grid', 'Responsive Web Design', 'Media Queries'],
      processes: ['Wireframing & UI Planning', 'Requirement Analysis', 'Responsive Design Implementation', 'Testing & Debugging'],
      features: ['Homepage', 'Product Listing Page', 'Product Details Page', 'Cart UI', 'Navigation Bar', 'Footer']
    },
    inventory: {
      title: 'FullStack Inventory Management Mobile App',
      date: 'Jul 2026 – Aug 2026',
      color: '#4FD1C5',
      summary: 'A cross-platform mobile application built individually with React Native for tracking stock items seamlessly across screen sizes.',
      tech: ['React Native (Framework)'],
      css: ['Flexbox', 'CSS Grid', 'Responsive App Design', 'Media Queries'],
      processes: [],
      features: ['Add Items', 'Delete Items', 'All Items', 'Edit Items', 'Low Stock Items']
    },
    visa: {
      title: 'Smart Visa Travel Document Tracker',
      date: 'Mar 2026 – Apr 2026',
      color: '#F2B705',
      summary: 'Full-stack web application developed solo using HTML5, CSS3, JavaScript, Node.js, Express.js, and MongoDB with structured UI planning and testing.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
      css: ['Flexbox', 'CSS Grid', 'Responsive Web Design', 'Media Queries'],
      processes: ['Wireframing & UI Planning', 'Requirement Analysis', 'Responsive Design Implementation', 'Testing & Debugging'],
      features: ['Homepage', 'Product Listing Page', 'Product Details Page', 'Cart UI', 'Navigation Bar', 'Footer']
    },
    food: {
      title: 'Food Delivery Mobile Application',
      date: 'May 2025 – Jun 2025',
      color: '#8C6BFF',
      summary: 'Full-stack mobile application built individually using React Native with responsive layouts, cart management, and payment options.',
      tech: ['React Native (Framework)'],
      css: ['Flexbox', 'CSS Grid', 'Responsive Web Design', 'Media Queries'],
      processes: [],
      features: ['Homepage', 'Navigation Bar', 'Header & Footer', 'Add to Cart', 'Payment Options', 'Different Food Items']
    }
  };

  const filterBtns = document.querySelectorAll('[data-project-filter]');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.projectFilter;
      filterBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      projectCards.forEach(card => {
        card.classList.toggle('hidden-card', f !== 'all' && card.dataset.category !== f);
      });
    });
  });

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalBar = document.getElementById('modalBar');
  const modalDate = document.getElementById('modalDate');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalTech = document.getElementById('modalTech');
  const modalCss = document.getElementById('modalCss');
  const modalProcBlock = document.getElementById('modalProcBlock');
  const modalProcesses = document.getElementById('modalProcesses');
  const modalFeatures = document.getElementById('modalFeatures');

  const fillList = (el, items) => {
    el.innerHTML = items.map(t => `<li>${t}</li>`).join('');
  };

  const openProjectModal = (id) => {
    const data = projectDetails[id];
    if (!data || !modal) return;
    modalBar.style.background = data.color;
    modalDate.textContent = data.date;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalTech.innerHTML = data.tech.map(t => `<span>${t}</span>`).join('');
    fillList(modalCss, data.css);
    if (data.processes.length) {
      modalProcBlock.hidden = false;
      fillList(modalProcesses, data.processes);
    } else {
      modalProcBlock.hidden = true;
    }
    fillList(modalFeatures, data.features);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeProjectModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  projectCards.forEach(card => {
    card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  /* ---------- Tabbed Certifications / Leadership & Awards ---------- */
  const certTabs = document.querySelectorAll('.cert-tab');
  certTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      certTabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.tab-pane').forEach(pane => {
        const show = pane.id === `tab-${target}`;
        pane.hidden = !show;
        pane.classList.toggle('active', show);
      });
    });
  });

  /* ---------- One-Click Copy Buttons ---------- */
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      showToast(`Copied: ${text}`);
      setTimeout(() => { btn.textContent = orig; }, 1600);
    });
  });

  /* ---------- Validated Contact Form -> mailto ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMsg').value.trim();
      if (!name || !email || !message) {
        return showToast('Please fill in name, email, and message.');
      }
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Hi Ashish,\n\n${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:8000ashishgupta@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client...');
      contactForm.reset();
    });
  }

  /* ---------- Scroll Spy, Progress Bar, Telemetry & Timeline ---------- */
  const sections = document.querySelectorAll('main .section, .hero');
  const navLinks = document.querySelectorAll('.nav-link');
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const telemetrySec = document.getElementById('telemetrySec');
  const telemetryPct = document.getElementById('telemetryPct');
  const expTimeline = document.getElementById('expTimeline');
  const timelineProgress = document.getElementById('timelineProgress');

  const secLabels = {
    hero: 'SEC 00 // HERO',
    about: 'SEC 01 // ABOUT',
    experience: 'SEC 02 // EXPERIENCE',
    internships: 'SEC 03 // INTERNSHIPS',
    projects: 'SEC 04 // PROJECTS',
    skills: 'SEC 05 // SKILLS GLOBE',
    education: 'SEC 06 // EDUCATION',
    contact: 'SEC 07 // CONTACT'
  };

  const revealEls = document.querySelectorAll('.reveal');
  const revealVisibleNow = (forceAll = false) => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(el => {
      if (el.classList.contains('in')) return;
      const rect = el.getBoundingClientRect();
      if (forceAll || rect.top <= vh + 40) {
        el.classList.add('in');
      }
    });
  };

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    const doc = document.documentElement;
    const height = doc.scrollHeight - doc.clientHeight;
    const pct = height > 0 ? Math.min(100, Math.max(0, (scrollTop / height) * 100)) : 0;
    const nearBottom = scrollTop + window.innerHeight >= doc.scrollHeight - 48;

    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (telemetryPct) telemetryPct.textContent = `${String(Math.round(pct)).padStart(2, '0')}%`;
    if (siteHeader) siteHeader.style.borderBottomColor = scrollTop > 12 ? 'var(--accent)' : 'var(--line)';

    let currentId = 'hero';
    if (nearBottom) {
      currentId = 'contact';
    } else {
      sections.forEach(sec => {
        if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
      });
    }
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
    if (telemetrySec && secLabels[currentId]) {
      telemetrySec.textContent = secLabels[currentId];
    }

    if (expTimeline && timelineProgress) {
      const rect = expTimeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const fill = Math.max(0, Math.min(1, (viewMid - rect.top) / rect.height));
      timelineProgress.style.height = `${fill * 100}%`;
    }

    revealVisibleNow(nearBottom);
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
  window.addEventListener('resize', updateOnScroll);
  updateOnScroll();

  /* ---------- Reveal on Scroll ---------- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), (index % 4) * 45);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -10px 0px' });
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealVisibleNow(true);
  }

  /* ---------- Print Resume Button ---------- */
  const printResumeBtn = document.getElementById('printResumeBtn');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => window.print());
  }

  /* ---------- Back to Top with Circular Progress Ring ---------- */
  const backToTop = document.getElementById('backToTop');
  const bttProgress = document.getElementById('bttProgress');
  const ringCircumference = 2 * Math.PI * 16;

  if (bttProgress) {
    bttProgress.style.strokeDasharray = `${ringCircumference}`;
    bttProgress.style.strokeDashoffset = `${ringCircumference}`;
  }

  const updateBackToTop = () => {
    if (!backToTop) return;
    const scrollTop = window.scrollY;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const pct = height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0;
    backToTop.classList.toggle('visible', scrollTop > 320);
    if (bttProgress) {
      bttProgress.style.strokeDashoffset = `${ringCircumference * (1 - pct)}`;
    }
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Command Palette (Ctrl+K / Cmd+K) ---------- */
  const cmdPalette = document.getElementById('cmdPalette');
  const cmdOpenBtn = document.getElementById('cmdOpenBtn');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  const commands = [
    { group: 'Navigate', label: 'About', hint: '01', run: () => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: 'Experience', hint: '02', run: () => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: 'Internships', hint: '03', run: () => document.querySelector('#internships')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: 'Projects', hint: '04', run: () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: '3D Skills Globe', hint: '05', run: () => document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: 'Education & Certifications', hint: '06', run: () => document.querySelector('#education')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Navigate', label: 'Contact', hint: '07', run: () => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) },
    { group: 'Projects', label: 'Smart Wall Paint Visualizer', hint: 'MERN', run: () => openProjectModal('paint') },
    { group: 'Projects', label: 'Inventory Management Mobile App', hint: 'React Native', run: () => openProjectModal('inventory') },
    { group: 'Projects', label: 'Smart Visa Travel Document Tracker', hint: 'MERN', run: () => openProjectModal('visa') },
    { group: 'Projects', label: 'Food Delivery Mobile Application', hint: 'React Native', run: () => openProjectModal('food') },
    { group: 'Theme', label: 'Coat: Safety Orange', hint: '#ff6b35', run: () => applyAccent('#ff6b35', '#1a0f08', 'Safety Orange', true) },
    { group: 'Theme', label: 'Coat: Blueprint Cyan', hint: '#4fd1c5', run: () => applyAccent('#4fd1c5', '#041918', 'Blueprint Cyan', true) },
    { group: 'Theme', label: 'Coat: Signal Amber', hint: '#f2b705', run: () => applyAccent('#f2b705', '#1a1300', 'Signal Amber', true) },
    { group: 'Theme', label: 'Coat: Alloy Violet', hint: '#8c6bff', run: () => applyAccent('#8c6bff', '#100824', 'Alloy Violet', true) },
    { group: 'Actions', label: 'Copy Email (8000ashishgupta@gmail.com)', hint: 'Copy', run: () => { navigator.clipboard?.writeText('8000ashishgupta@gmail.com'); showToast('Email copied!'); } },
    { group: 'Actions', label: 'Copy Phone (+91 8868984621)', hint: 'Copy', run: () => { navigator.clipboard?.writeText('+918868984621'); showToast('Phone copied!'); } },
    { group: 'Actions', label: 'Print / Save Resume as PDF', hint: 'Print', run: () => window.print() },
    { group: 'Links', label: 'Open GitHub (github.com/As-ish)', hint: '↗', run: () => window.open('https://github.com/As-ish', '_blank', 'noopener') },
    { group: 'Links', label: 'Open LinkedIn', hint: '↗', run: () => window.open('https://www.linkedin.com/feed/', '_blank', 'noopener') }
  ];

  let cmdFiltered = commands.slice();
  let cmdActiveIdx = 0;

  const renderCommands = () => {
    if (!cmdList) return;
    if (!cmdFiltered.length) {
      cmdList.innerHTML = '<li class="cmd-empty">No matching commands found.</li>';
      return;
    }
    cmdList.innerHTML = cmdFiltered.map((c, i) => `
      <li class="cmd-item${i === cmdActiveIdx ? ' active' : ''}" role="option" aria-selected="${i === cmdActiveIdx}" data-idx="${i}">
        <span><span class="cmd-group">${c.group}</span> ${c.label}</span>
        <span class="cmd-hint">${c.hint}</span>
      </li>
    `).join('');
  };

  const openCmdPalette = () => {
    if (!cmdPalette) return;
    cmdPalette.hidden = false;
    document.body.style.overflow = 'hidden';
    if (cmdInput) {
      cmdInput.value = '';
      cmdFiltered = commands.slice();
      cmdActiveIdx = 0;
      renderCommands();
      setTimeout(() => cmdInput.focus(), 20);
    }
  };

  const closeCmdPalette = () => {
    if (!cmdPalette || cmdPalette.hidden) return;
    cmdPalette.hidden = true;
    document.body.style.overflow = '';
  };

  const executeCmd = (idx) => {
    const cmd = cmdFiltered[idx];
    if (!cmd) return;
    closeCmdPalette();
    cmd.run();
  };

  if (cmdOpenBtn) cmdOpenBtn.addEventListener('click', openCmdPalette);
  if (cmdPalette) {
    cmdPalette.addEventListener('click', (e) => {
      if (e.target === cmdPalette) closeCmdPalette();
    });
  }
  if (cmdList) {
    cmdList.addEventListener('click', (e) => {
      const item = e.target.closest('.cmd-item');
      if (item) executeCmd(Number(item.dataset.idx));
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      const q = cmdInput.value.trim().toLowerCase();
      cmdFiltered = commands.filter(c =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
      );
      cmdActiveIdx = 0;
      renderCommands();
    });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx + 1) % Math.max(1, cmdFiltered.length);
        renderCommands();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdActiveIdx = (cmdActiveIdx - 1 + Math.max(1, cmdFiltered.length)) % Math.max(1, cmdFiltered.length);
        renderCommands();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCmd(cmdActiveIdx);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette && !cmdPalette.hidden) closeCmdPalette();
      else openCmdPalette();
    } else if (e.key === 'Escape' && cmdPalette && !cmdPalette.hidden) {
      closeCmdPalette();
    }
  });
});
