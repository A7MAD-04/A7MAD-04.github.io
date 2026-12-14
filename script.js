// ─── Theme toggle (light cream / dark) ─────────────────────────
document.getElementById('theme-toggle').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

// ─── Footer year ───────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ─── Stat counters (synced with real card counts) ──────────────
function updateCounterTargets() {
  const counts = {
    'research':      document.querySelectorAll('.research-card').length,
    'project':       document.querySelectorAll('.project-card').length,
    'certification': document.querySelectorAll('.cert-card').length,
  };
  document.querySelectorAll('.stat').forEach(stat => {
    const label = stat.querySelector('.stat-label');
    const num   = stat.querySelector('.stat-num[data-target]');
    if (!label || !num) return;
    const text = label.textContent.toLowerCase();
    for (const [key, val] of Object.entries(counts)) {
      if (text.includes(key)) { num.setAttribute('data-target', val); break; }
    }
  });
}

let countersDone = false;
function animateCounters() {
  if (countersDone) return;
  countersDone = true;
  updateCounterTargets();
  document.querySelectorAll('.stat-num[data-target]').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let count = 0;
    const step = Math.max(target / 30, 0.1);
    const timer = setInterval(() => {
      count += step;
      if (count >= target) { el.textContent = target; clearInterval(timer); }
      else el.textContent = Math.floor(count);
    }, 35);
  });
}

// ─── Fade-in on scroll ─────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    if (entry.target.classList.contains('about-stats')) animateCounters();
  });
}, { threshold: 0.1 });

document.querySelectorAll('.about-grid > *, .exp-item, .skill-icon, .skill-category, .split-col, .project-card')
  .forEach(el => { el.classList.add('fade-in'); observer.observe(el); });

// ─── Navbar: background + active link on scroll ────────────────
const nav = document.getElementById('navbar');
const navAnchors = [...document.querySelectorAll('.nav-links a')];
const targets = navAnchors.map(a => document.querySelector(a.getAttribute('href')));

function onScroll() {
  nav.classList.toggle('scrolled', window.scrollY > 40);
  const pos = window.scrollY + 140;
  let current = 0;
  // ties (e.g. side-by-side Certifications / Publications) keep the first link
  targets.forEach((t, i) => {
    if (t && t.offsetTop <= pos && t.offsetTop > targets[current].offsetTop) current = i;
  });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = targets.length - 1;
  navAnchors.forEach((a, i) => a.classList.toggle('active', i === current));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ─── Mobile menu ───────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navAnchors.forEach(link => link.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// ─── Project data ──────────────────────────────────────────────
const projects = {
  churn: {
    title: 'Customer Churn Intelligence Platform',
    tag: 'Machine Learning',
    desc: 'End-to-end ML platform predicting customer churn using Logistic Regression, Random Forest, and Gradient Boosting with SHAP-based feature importance. Served via FastAPI REST endpoints with an interactive analytics dashboard showing churn probability scores and revenue-at-risk metrics. Containerized with Docker.',
    metrics: [
      'AUC Score: 0.84',
      '7,043 customers analyzed',
      '3 ML models benchmarked',
      'Full preprocessing pipeline (imputation, encoding, scaling)',
      'Interactive analytics dashboard',
      'Containerized with Docker'
    ],
    stack: ['Python', 'Scikit-learn', 'FastAPI', 'React', 'TypeScript', 'Docker', 'Pandas', 'NumPy', 'SHAP'],
    github: 'https://github.com/A7MAD-04/customer-churn-platform'
  },
  nlp: {
    title: 'NLP Sentiment Analysis Platform',
    tag: 'NLP · Machine Learning',
    desc: 'End-to-end NLP platform that classifies airline tweets into positive, neutral, or negative sentiment in real-time. Built a full pipeline from raw text cleaning and TF-IDF vectorization to a trained Linear SVM model, served via FastAPI and visualized in an interactive React dashboard with probability distribution charts.',
    metrics: [
      'Accuracy: 77.8% on 3-class sentiment classification',
      '14,640 labeled airline tweets analyzed',
      'Full NLP pipeline: cleaning, stopword removal, TF-IDF vectorization',
      'Linear SVM model trained and benchmarked against Logistic Regression',
      'REST API with FastAPI + interactive React dashboard',
      'Probability distribution charts with Recharts',
      'Fully containerized with Docker Compose'
    ],
    stack: ['Python', 'Scikit-learn', 'NLTK', 'TF-IDF', 'FastAPI', 'React', 'TypeScript', 'Recharts', 'Docker'],
    github: 'https://github.com/A7MAD-04/nlp-sentiment-platform'
  },
  skilllink: {
    title: 'SkillLink — AI-Powered Freelance Marketplace',
    tag: 'Full-Stack AI · Graduation Project',
    desc: 'Full-stack freelance marketplace with an ML-powered recommendation engine matching freelancers to job postings via skill-profile similarity. Backend/ML lead: built the skill-matching recommender plus 5 ML systems covering pricing, screening, and skill-gap analysis, along with real-time analytics pipelines tracking user activity, engagement metrics, and platform reporting for business stakeholders.',
    metrics: [
      'ML-powered recommender engine using skill-profile similarity',
      '5 ML systems: pricing, screening, skill-gap analysis',
      'Real-time analytics pipeline for user engagement',
      'RESTful API with FastAPI + PostgreSQL',
      'React + TypeScript frontend',
      'Platform reporting dashboard for stakeholders',
      'Containerized with Docker'
    ],
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Pandas', 'REST APIs'],
    github: 'https://github.com/JACOB22194/skillink-platform'
  }
};

// ─── Modal ─────────────────────────────────────────────────────
function showModal(html) {
  document.getElementById('modal-body').innerHTML = html;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function openProject(id) {
  const p = projects[id];
  if (!p) return;
  const link = p.github
    ? `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary">View on GitHub ↗</a>`
    : `<p class="m-private">🔒 Private repository — not publicly available</p>`;
  showModal(`
    <div class="m-tags"><span class="m-tag">${p.tag}</span></div>
    <h2 class="m-title">${p.title}</h2>
    <p class="m-desc">${p.desc}</p>
    <div class="m-label">Key Highlights</div>
    <ul class="m-list">${p.metrics.map(m => `<li>${m}</li>`).join('')}</ul>
    <div class="m-label">Tech Stack</div>
    <div class="m-stack">${p.stack.map(s => `<span>${s}</span>`).join('')}</div>
    ${link}
  `);
}

function openPaper() {
  showModal(document.getElementById('paper-detail').innerHTML);
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
