(() => {
  'use strict';

  const PROFILE = {
    name: 'Niravkumar Pathar',
    email: 'niravpathar5@gmail.com',
    github: 'https://github.com/sudo-123',
    linkedin: 'https://www.linkedin.com/in/niravkumar-pathar-822a20222',
  };

  const PROJECT_DETAILS = {
    cryptoshield: {
      badge: 'Featured · Security',
      title: 'CryptoShield-AI',
      summary:
        'An AI-assisted tool that checks cryptographic security and post-quantum readiness while exporting CycloneDX CBOM files.',
      highlights: [
        'Evaluates cryptographic usage and posture for security review.',
        'Checks post-quantum readiness to surface modernization risks early.',
        'Exports structured CycloneDX CBOM (Cryptographic Bill of Materials) files for automated security workflows.',
      ],
      stack: ['Python', 'CycloneDX CBOM', 'Post-Quantum Security', 'AI-Assisted Analysis'],
      repo: 'https://github.com/sudo-123/CryptoShield-AI',
    },
    library: {
      badge: 'Full-Stack Web',
      title: 'Library-Management-System',
      summary:
        'A web application built to manage library records and database operations.',
      highlights: [
        'Centralized web interface for managing library record workflows.',
        'Relational MySQL database backend paired with PHP server-side operations.',
        'Structured HTML/CSS frontend focused on clear data entry and lookup.',
      ],
      stack: ['HTML', 'CSS', 'PHP', 'MySQL'],
      repo: 'https://github.com/sudo-123/Library-Management-System',
    },
    novatech: {
      badge: 'Frontend & SEO',
      title: 'novatech-premium',
      summary:
        'An electronics store website featuring structured data, sitemaps, and a built-in SEO audit tool.',
      highlights: [
        'Modern electronics storefront crafted with semantic HTML, CSS, and JavaScript.',
        'Includes structured data and sitemap support for improved search indexing.',
        'Built-in SEO audit utility to inspect key on-page optimization signals.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Structured Data / SEO'],
      repo: 'https://github.com/sudo-123/novatech-premium',
    },
  };

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---------- Theme Toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('np-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('np-theme', next);
    });
  }

  /* ---------- Mobile Menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Toast Helper ---------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  /* ---------- Scroll Reveal ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Active Nav on Scroll ---------- */
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = '';
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ---------- Skill Filter Tabs ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const matches = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });

  /* ---------- Interactive Terminal ---------- */
  const termOutput = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  const COMMANDS = {
    help: () =>
      'Available commands: whoami, about, skills, projects, edu, contact, github, linkedin, clear',
    whoami: () =>
      'Niravkumar Pathar — Cyber Security Graduate | Penetration Tester & Ethical Hacking Enthusiast',
    about: () =>
      'Focused on identifying and fixing system vulnerabilities through hands-on labs, CTFs, and pentesting projects. Seeking entry-level cyber security roles.',
    skills: () =>
      'Tools: Kali Linux, Nmap, Burp Suite, Metasploit, Wireshark, OWASP ZAP, Nikto, John the Ripper | Code: Python, Bash, SQL, HTML/JS | Labs: TryHackMe, HTB, VirtualBox/VMware',
    projects: () =>
      '1. CryptoShield-AI (Python) · 2. Library-Management-System (HTML/CSS/PHP/MySQL) · 3. novatech-premium (HTML/CSS/JS)',
    edu: () => 'Bsc.IT(HONS) Cyber Security — Parul University (2027)',
    contact: () => `Email: ${PROFILE.email} | GitHub: sudo-123 | LinkedIn: niravkumar-pathar-822a20222`,
    github: () => `Opening profile link: ${PROFILE.github}`,
    linkedin: () => `Opening profile link: ${PROFILE.linkedin}`,
  };

  function appendTerminalEntry(command, responseText, accentClass = '') {
    if (!termOutput) return;
    const entry = document.createElement('div');
    entry.className = 'term-entry';

    const cmdLine = document.createElement('div');
    cmdLine.className = 'term-line';
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = '└─$ ';
    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'cmd';
    cmdSpan.textContent = command;
    cmdLine.append(prompt, cmdSpan);

    const out = document.createElement('div');
    out.className = `term-out ${accentClass}`.trim();
    out.textContent = responseText;

    entry.append(cmdLine, out);
    termOutput.appendChild(entry);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      if (termOutput) termOutput.innerHTML = '';
      return;
    }

    if (COMMANDS[cmd]) {
      const cls = cmd === 'projects' || cmd === 'github' || cmd === 'linkedin' ? 'term-cyan' : '';
      appendTerminalEntry(cmd, COMMANDS[cmd](), cls);
      if (cmd === 'github') {
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
      } else if (cmd === 'linkedin') {
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
      }
    } else {
      appendTerminalEntry(cmd, `command not found: ${cmd}. Try 'help' to list available commands.`, 'term-muted');
    }
  }

  if (termForm && termInput) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runCommand(termInput.value);
      termInput.value = '';
    });
  }

  document.querySelectorAll('.term-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd') || '';
      runCommand(cmd);
    });
  });

  /* ---------- Copy Email ---------- */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const text = copyEmailBtn.getAttribute('data-copy') || PROFILE.email;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Email copied to clipboard');
      } catch {
        const helper = document.createElement('input');
        helper.value = text;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
        showToast('Email copied to clipboard');
      }
    });
  }

  /* ---------- Contact Form (mailto composer) ---------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();

      const body = `Hi Niravkumar,\n\n${message}\n\nBest regards,\n${name}`;
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening your email client...');
    });
  }

  /* ---------- Project Detail Modal ---------- */
  const modal = document.getElementById('project-modal');
  const modalBadge = document.getElementById('modal-badge');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalStack = document.getElementById('modal-stack');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalClose = document.getElementById('modal-close');
  const modalDismiss = document.getElementById('modal-dismiss');
  let lastTrigger = null;

  function openProjectModal(key, trigger) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    lastTrigger = trigger || null;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalRepoLink.href = data.repo;

    modalHighlights.innerHTML = '';
    data.highlights.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalStack.innerHTML = '';
    data.stack.forEach((tech) => {
      const li = document.createElement('li');
      li.textContent = tech;
      modalStack.appendChild(li);
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('.project-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project'), btn);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  /* ---------- Subtle Network Nodes Canvas ---------- */
  const canvas = document.getElementById('bg-canvas');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const NODE_COUNT = 38;
    const MAX_DIST = 140;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function initNodes() {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.9,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const isLight = root.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(5, 150, 105, 0.35)' : 'rgba(16, 185, 129, 0.42)';

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * (isLight ? 0.14 : 0.18);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isLight
              ? `rgba(8, 145, 178, ${alpha})`
              : `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      window.requestAnimationFrame(tick);
    }

    resize();
    initNodes();
    window.addEventListener('resize', resize);
    tick();
  }
})();
