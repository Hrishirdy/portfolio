/* ==========================================================================
   PORTFOLIO JAVASCRIPT
   Edit PORTFOLIO_PROJECTS below to swap images, update URLs, or add projects.
   All interactive features are accessible and zero-dependency.
========================================================================== */

// =========================================================================
// 1. PROJECT DATA (Easy to edit — add, remove, or update entries here)
// =========================================================================
const PORTFOLIO_PROJECTS = [
  {
    id: 'nala-ai',
    rank: 1,
    tier: 'rank1', // #1 — Full-width XL Flagship Hero Card (12/12 cols)
    title: 'Nala AI',
    badgeText: '#1 Flagship · AI & Web',
    badgeTone: 'emerald',
    categories: ['AI', 'Web', 'Backend'],
    timeline: 'Jun 2026 – Sep 2026',
    shortDescription:
      'AI-powered recipe recommendation system that turns photos of available grocery ingredients into practical meal ideas, helping families save money and reduce food waste.',
    problemSolved:
      'People frequently struggle to decide what to cook with ingredients already at home, resulting in unnecessary grocery purchases, wasted time searching for recipes, and avoidable food wastage.',
    features: [
      '4-step workflow: Upload ingredient image → AI ingredient recognition → Recipe recommendations → Missing ingredient shopping list',
      'Dietary preference consideration, nutrition information, and cooking time estimation',
      'Budget-aware suggestions designed to maximize ingredients already on hand',
      'Clean web frontend paired with Python Flask backend and DBMS workflow',
      'UI elements and application flow refined using AI-assisted development tools',
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'DBMS', 'Image Recognition AI'],
    techNote: 'Frontend uses HTML/CSS/JS; prototype backend in Python Flask with relational database layer.',
    image: 'assets/nala-ai-cover.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy?tab=repositories',
    theme: {
      gradient: 'from-emerald-500/30 via-teal-500/20 to-cyan-500/25 dark:from-emerald-950/95 dark:via-teal-950/85 dark:to-slate-950',
      accentText: 'text-emerald-700 dark:text-emerald-300',
      tagLabel: 'AI Recipe Recommendation System',
      iconSvg: `<svg class="h-16 w-16 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.3 6H8.3C6.3 13.7 5 11.5 5 9a7 7 0 0 1 7-7Z"></path>
        <path d="M9 18h6M10 22h4M12 6v4M10 8h4"></path>
      </svg>`,
    },
  },
  {
    id: 'god-seed',
    rank: 2,
    tier: 'rank2', // #2 — Large Asymmetric Card (7/12 cols) with real Game Poster!
    title: 'God Seed',
    badgeText: '#2 · 3D Browser Game',
    badgeTone: 'amber',
    categories: ['Game', 'Web'],
    timeline: 'Game Jam Hyderabad 2026',
    shortDescription:
      '3D third-person action, defense & survival game built by Team Hexcore for the "Small Beginnings" theme. Carry water from distant pools to grow one glowing seed into the 16 m God Tree while fighting monster waves and 5 giant bosses.',
    problemSolved:
      'Built in a 48-hour game jam to interpret "Small Beginnings" mechanically: every single system revolves around keeping one tiny seed alive until a rainstorm restores a dying grey world back to green (and unlocks New Game+).',
    features: [
      '5 tree growth stages (0.2 m seedling → 16 m God Tree) with evolving world atmosphere: Grey Dawn, Moonlit Night, Creepy Fog, Stormy Dusk, Golden Sunrise & Rain',
      '5 unique bosses guarding each evolution: Dire Wolf Alpha, Venom Spider, Stone Golem, Dinosaur, and the final Dragon',
      'Water-carrying mechanics (slowdown & spilling on hit) with 5 container upgrades: Spoon (1L), Glass (2L), Bucket (5L), Barrel (10L), Tank (15L)',
      '5 weapons unlocked via boss Fire Aura: Fist, Katana, Spear, Gun, and Fire Staff — plus Heart Fruit, Rage Orb & Swift Wind buffs',
      'Defensive traps & obstacles: barricades, spike traps, bait scarecrows, mud pits, fire pots, and tree-ring defenses',
      'Cross-platform desktop (WASD + Mouse) and mobile touch controls (virtual joystick, installable PWA) from one Three.js codebase',
    ],
    techStack: ['Three.js (WebGL)', 'Vite', 'JavaScript', 'Phaser 3 (2D Proto)', 'PWA', 'Touch Controls'],
    techNote: 'Team Hexcore (Sriram, Hrishikesh, Joshnavi, Ananya) · Game Jam Hyderabad 2026 · Evolved from a 2D Phaser 3 prototype to a 3D Three.js open-world game.',
    image: 'assets/god-seed-poster.png',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy?tab=repositories',
    theme: {
      gradient: 'from-amber-500/25 via-emerald-900/20 to-slate-900 dark:from-amber-950/90 dark:via-emerald-950/75 dark:to-slate-950',
      accentText: 'text-amber-700 dark:text-amber-300',
      tagLabel: 'Team Hexcore · Game Jam 2026',
      iconSvg: `<svg class="h-12 w-12 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 22V10"></path>
        <path d="M12 10C12 6 8.5 3 4 3c0 4.5 3 8 8 8Z"></path>
        <path d="M12 14c0-3.5 3-6 8-6 0 4.5-3 7-8 7Z"></path>
      </svg>`,
    },
  },
  {
    id: 'visage-ai',
    rank: 3,
    tier: 'rank3', // #3 — Medium Card (5/12 cols — visibly smaller than #2!)
    title: 'VISAGE AI',
    badgeText: '#3 · Computer Vision',
    badgeTone: 'violet',
    categories: ['AI', 'Web'],
    timeline: 'AI / ML Project',
    shortDescription:
      'AI hairstyle recommendation system that analyzes facial features from an uploaded photo to suggest hairstyles suited to your face shape before visiting a salon.',
    problemSolved:
      'People often struggle to identify hairstyles that complement their face shape and appearance, leading them to pick cuts without knowing how they will actually look.',
    features: [
      'Face scanning through an uploaded photo',
      'Automated face detection and recognition pipeline',
      'Facial feature and face-shape analysis using image processing',
      'Tailored hairstyle suggestions based on detected facial characteristics',
      'Clean, user-friendly interface built for quick styling decisions',
    ],
    techStack: ['HTML', 'CSS', 'AI / ML', 'Face Recognition', 'Image Processing'],
    techNote: '',
    image: 'assets/visage-ai-cover.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy?tab=repositories',
    theme: {
      gradient: 'from-violet-500/25 via-purple-500/20 to-fuchsia-500/25 dark:from-violet-950/95 dark:via-slate-900 dark:to-purple-950/85',
      accentText: 'text-violet-700 dark:text-violet-300',
      tagLabel: 'AI Hairstyle Recommendation',
      iconSvg: `<svg class="h-11 w-11 text-violet-600 dark:text-violet-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 8V6a2 2 0 0 1 2-2h2M4 16v2a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v2M16 20h2a2 2 0 0 0 2-2v-2"></path>
        <circle cx="12" cy="10" r="3"></circle>
        <path d="M8.5 16.5a4.5 4.5 0 0 1 7 0"></path>
      </svg>`,
    },
  },
  {
    id: 'seedstack',
    rank: 4,
    tier: 'compact', // Remaining 3 — Small Compact Cards (4/12 cols each)
    title: 'SEEDSTACK',
    badgeText: 'AgriTech Platform',
    badgeTone: 'lime',
    categories: ['AI', 'Web', 'AgriTech', 'Backend'],
    timeline: 'Telangana & AP Focus',
    shortDescription:
      'AI farmer-to-vendor marketplace connecting farmers & FPOs directly with buyers to cut middlemen and waste.',
    problemSolved:
      'Farmers often earn lower prices because of intermediaries while buyers pay more. Finding reliable bulk buyers, coordinating transport, and preventing crop wastage remain major hurdles across the supply chain.',
    features: [
      'Farmer registration with government ID verification and admin account approval',
      'Crop listings, buyer requirement posts, and direct price negotiation',
      'AI crop price suggestions, demand forecasting, and price trend prediction',
      'Route optimization and GPS-based delivery tracking with Leaflet maps',
      'Online & cash payment options with platform-recorded direct settlement',
      'Bilingual Telugu & English UI with minimal fixed-fee tier model',
    ],
    techStack: ['Next.js 14', 'React 18', 'TypeScript', 'Supabase', 'Leaflet', 'Recharts', 'Tailwind CSS', 'Zod'],
    techNote: 'Verified full-stack architecture with Vitest test suite and Supabase backend.',
    image: 'assets/seedstack-cover.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy/seedstack',
    theme: {
      gradient: 'from-lime-500/20 via-emerald-500/15 to-teal-500/15 dark:from-emerald-950/85 dark:via-lime-950/60 dark:to-slate-900',
      accentText: 'text-emerald-700 dark:text-emerald-300',
      tagLabel: 'Farmer-to-Vendor Marketplace',
      iconSvg: `<svg class="h-7 w-7 text-emerald-600 dark:text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10h18M5 10v10M19 10v10M4 10l2-6h12l2 6M9 20v-5h6v5"></path>
      </svg>`,
    },
  },
  {
    id: 'kisan-ai',
    rank: 5,
    tier: 'compact',
    title: 'AI Plant Doctor (KisanAI)',
    badgeText: 'AgriTech AI',
    badgeTone: 'cyan',
    categories: ['AI', 'Web', 'AgriTech'],
    timeline: 'Crop Health AI',
    shortDescription:
      'Detects crop diseases from uploaded leaf images and recommends suitable medicines and preventive care.',
    problemSolved:
      'Farmers cannot always identify crop diseases early, agricultural experts may not be readily available, incorrect pesticide choices can damage crops, and delayed treatment can cause significant crop loss.',
    features: [
      'Leaf-image upload for fast crop disease identification',
      'Recommendations for suitable medicines and timely treatment',
      'Preventive measures to protect healthy crops from spreading infection',
      'Accessible web interface assisting farmers without delayed manual diagnosis',
    ],
    techStack: ['Web App', 'Computer Vision', 'AI / ML', 'Disease Detection'],
    techNote: '',
    image: 'assets/kisan-ai-cover.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy?tab=repositories',
    theme: {
      gradient: 'from-cyan-500/20 via-teal-500/15 to-emerald-500/15 dark:from-cyan-950/90 dark:via-teal-950/75 dark:to-slate-900',
      accentText: 'text-cyan-700 dark:text-cyan-300',
      tagLabel: 'Crop Disease Detection',
      iconSvg: `<svg class="h-7 w-7 text-cyan-600 dark:text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
        <path d="M15 9h3M16.5 7.5v3"></path>
      </svg>`,
    },
  },
  {
    id: 'sbams',
    rank: 6,
    tier: 'compact',
    title: 'Smart Building System (SBAMS)',
    badgeText: 'Automation',
    badgeTone: 'sky',
    categories: ['IoT', 'Web', 'Backend'],
    timeline: 'Academic Project',
    shortDescription:
      'Centralized web system for room usage, power consumption logs, maintenance requests & real-time status.',
    problemSolved:
      'Managing building operations via manual logbooks, Excel sheets, and verbal reporting causes delayed maintenance, missing historical records, and weak accountability.',
    features: [
      'Normalized ER diagram & 3NF relational schema (User, Building, Room, EnergyUsageLog, MaintenanceRequest)',
      'Responsive HTML/CSS/Bootstrap forms with client-side JavaScript validation',
      'Java Servlets, JSP & JDBC backend using PreparedStatement for SQL-injection safety',
      'Near real-time building status updates via Fetch API / AJAX polling without full page reloads',
      'Role-aware workflows for Admin, Maintenance Staff, Security Staff & Managers',
    ],
    techStack: ['Java Servlets', 'JSP', 'JDBC', 'SQL (3NF)', 'Bootstrap', 'AJAX / Fetch'],
    techNote: 'Smart Building Automation & Monitoring System (SBAMS).',
    image: 'assets/sbams-cover.svg',
    liveUrl: '',
    githubUrl: 'https://github.com/Hrishirdy?tab=repositories',
    theme: {
      gradient: 'from-sky-500/20 via-indigo-500/15 to-blue-500/20 dark:from-sky-950/85 dark:via-slate-900 dark:to-indigo-950/75',
      accentText: 'text-sky-700 dark:text-sky-300',
      tagLabel: 'Smart Building Monitoring',
      iconSvg: `<svg class="h-7 w-7 text-sky-600 dark:text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 21h18"></path>
        <path d="M5 21V7l8-4v18"></path>
        <path d="M19 21V11l-6-4"></path>
        <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"></path>
      </svg>`,
    },
  },
];

// =========================================================================
// 2. THEME TOGGLE (Dark / Light mode persisted in localStorage)
// =========================================================================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;

themeToggleBtn?.addEventListener('click', () => {
  const isDark = htmlEl.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// =========================================================================
// 3. STICKY NAVBAR SCROLL STATE & MOBILE MENU
// =========================================================================
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

function updateNavbarState() {
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 16);

  // Update top scroll-progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }

  // Toggle floating back-to-top button
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.classList.toggle('show', window.scrollY > 520);
  }
}

window.addEventListener('scroll', updateNavbarState, { passive: true });
updateNavbarState();

function toggleMobileMenu(forceClose = false) {
  if (!mobileMenu || !mobileMenuBtn) return;
  const shouldOpen = forceClose ? false : mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', !shouldOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
  menuIconOpen?.classList.toggle('hidden', shouldOpen);
  menuIconClose?.classList.toggle('hidden', !shouldOpen);
}

mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu());
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// =========================================================================
// 4. ACTIVE NAV LINK HIGHLIGHTING (IntersectionObserver)
// =========================================================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window && sections.length && navLinks.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('active', isMatch);
        });
      });
    },
    {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// =========================================================================
// 5. SUBTLE SCROLL REVEAL ANIMATIONS
// =========================================================================
const revealElements = document.querySelectorAll('.reveal');

function observeReveals(nodes) {
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('visible'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  nodes.forEach((node) => revealObserver.observe(node));
}

observeReveals(revealElements);

// =========================================================================
// 6. PROJECT CARDS RENDERING, FILTERING & DETAIL MODAL
// =========================================================================
const projectsGrid = document.getElementById('projects-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

const modal = document.getElementById('project-modal');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalVisual = document.getElementById('modal-visual');
const modalCategory = document.getElementById('modal-category');
const modalTimeline = document.getElementById('modal-timeline');
const modalStatusBadge = document.getElementById('modal-status-badge');
const modalTitle = document.getElementById('modal-title');
const modalSummary = document.getElementById('modal-summary');
const modalProblem = document.getElementById('modal-problem');
const modalFeatures = document.getElementById('modal-features');
const modalTech = document.getElementById('modal-tech');
const modalTechNote = document.getElementById('modal-tech-note');
const modalLiveLink = document.getElementById('modal-live-link');
const modalGithubLink = document.getElementById('modal-github-link');

let lastFocusedElement = null;

function buildProjectVisual(project, sizeClass = 'h-48', compact = false, imgPosition = 'object-center') {
  if (project.image) {
    return `<img src="${project.image}" alt="${project.title} preview" class="${sizeClass} w-full object-cover ${imgPosition}" />`;
  }

  const iconBoxSize = compact ? 'h-12 w-12 rounded-xl mb-1.5' : 'h-20 w-20 rounded-2xl mb-3';
  const labelClass = compact ? 'text-[10px]' : 'text-[11px]';

  return `
    <div class="relative ${sizeClass} w-full bg-gradient-to-br ${project.theme.gradient} flex flex-col items-center justify-center p-5 text-center overflow-hidden">
      <div class="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_25%_25%,currentColor,transparent_50%)] ${project.theme.accentText}"></div>
      <div class="relative flex ${iconBoxSize} items-center justify-center border border-white/40 dark:border-white/10 bg-white/75 dark:bg-slate-900/65 backdrop-blur shadow-sm">
        ${project.theme.iconSvg}
      </div>
      <span class="relative font-mono ${labelClass} font-semibold uppercase tracking-wider ${project.theme.accentText}">
        ${project.theme.tagLabel}
      </span>
    </div>
  `;
}

function renderProjects(filter = 'All') {
  if (!projectsGrid) return;

  const filtered =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(filter));

  const badgeStyles = {
    emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    amber: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    violet: 'bg-violet-500/15 text-violet-700 dark:text-violet-300',
    lime: 'bg-lime-500/15 text-lime-700 dark:text-lime-300',
    cyan: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300',
    sky: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  };

  projectsGrid.innerHTML = filtered
    .map((project) => {
      const badgeClass = badgeStyles[project.badgeTone] || badgeStyles.emerald;
      const badge = `<span class="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide ${badgeClass}">${project.badgeText}</span>`;

      const demoAction = (compact = false) => {
        const pad = compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs';
        return project.liveUrl
          ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal class="inline-flex items-center gap-1 rounded-xl bg-indigo-600 ${pad} font-semibold text-white hover:bg-indigo-500 transition-colors">
              Live Demo
              <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>
            </a>`
          : `<span data-stop-modal title="Live demo URL will be added soon" class="inline-flex items-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100/80 dark:bg-slate-800/60 ${pad} font-semibold text-slate-500 dark:text-slate-400 cursor-default">
              Demo Soon
            </span>`;
      };

      const isAllView = filter === 'All';

      // ===================================================================
      // TIER 1: Rank #1 Nala AI — XL FLAGSHIP (12/12 cols)
      // ===================================================================
      if (isAllView && project.tier === 'rank1') {
        const tags = project.techStack
          .map(
            (tech) =>
              `<span class="rounded-lg bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 px-3 py-1 font-mono text-xs font-medium text-emerald-800 dark:text-emerald-200">${tech}</span>`
          )
          .join('');

        return `
          <article
            data-project-id="${project.id}"
            tabindex="0"
            role="button"
            aria-label="Open details for ${project.title}"
            class="project-card group relative md:col-span-6 lg:col-span-12 grid lg:grid-cols-12 overflow-hidden rounded-[2rem] border-2 border-emerald-500/45 dark:border-emerald-500/40 bg-white/95 dark:bg-slate-900/85 backdrop-blur-xl shadow-2xl shadow-emerald-500/15 hover:border-emerald-400 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <div class="lg:col-span-5 overflow-hidden border-b lg:border-b-0 lg:border-r border-slate-200/70 dark:border-slate-800/80">
              <div class="h-full transition-transform duration-500 group-hover:scale-[1.03]">
                ${buildProjectVisual(project, 'h-60 sm:h-72 lg:h-full min-h-[310px]', false, 'object-center')}
              </div>
            </div>
            <div class="relative lg:col-span-7 flex flex-col justify-between p-7 sm:p-9 lg:p-11 overflow-hidden">
              <span class="rank-watermark hidden sm:block absolute bottom-14 right-6 text-[7.5rem] font-bold text-emerald-500/[0.08] dark:text-emerald-400/[0.08]" aria-hidden="true">01</span>
              <div class="relative">
                <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <div class="flex flex-wrap items-center gap-2">
                    ${badge}
                    <span class="font-mono text-xs text-slate-500 dark:text-slate-400">${project.categories.join(' · ')}</span>
                  </div>
                  <span class="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">${project.timeline}</span>
                </div>
                <h3 class="font-display text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  ${project.title}
                </h3>
                <p class="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  ${project.shortDescription}
                </p>
                <div class="mt-6 flex flex-wrap gap-2">${tags}</div>
              </div>
              <div class="relative mt-8 pt-5 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-3">
                ${demoAction(false)}
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-emerald-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                  GitHub Repo
                </a>
                <span class="ml-auto inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  Explore Flagship
                  <svg class="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
                </span>
              </div>
            </div>
          </article>
        `;
      }

      // ===================================================================
      // TIER 2: Rank #2 God Seed — LARGE (7/12 cols) with real Game Poster
      // ===================================================================
      if (isAllView && project.tier === 'rank2') {
        const tags = project.techStack
          .slice(0, 5)
          .map(
            (tech) =>
              `<span class="rounded-md bg-amber-500/10 dark:bg-amber-500/15 border border-amber-500/20 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-800 dark:text-amber-200">${tech}</span>`
          )
          .join('');

        return `
          <article
            data-project-id="${project.id}"
            tabindex="0"
            role="button"
            aria-label="Open details for ${project.title}"
            class="project-card group relative md:col-span-6 lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border-[1.75px] border-amber-500/45 dark:border-amber-500/40 bg-white/95 dark:bg-slate-900/80 backdrop-blur-xl shadow-xl shadow-amber-500/10 hover:border-amber-400 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            <div class="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80 bg-slate-950">
              <div class="transition-transform duration-500 group-hover:scale-[1.03]">
                ${buildProjectVisual(project, 'h-64 sm:h-72', false, 'object-[center_62%]')}
              </div>
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" aria-hidden="true"></div>
              <span class="rank-watermark absolute bottom-3 right-5 text-6xl font-bold text-amber-300/70 drop-shadow" aria-hidden="true">02</span>
            </div>
            <div class="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div class="flex flex-wrap items-center gap-2">
                    ${badge}
                    <span class="font-mono text-[11px] text-slate-500 dark:text-slate-400">Team Hexcore · 3D Game</span>
                  </div>
                  <span class="font-mono text-[11px] text-slate-400 dark:text-slate-500">${project.timeline}</span>
                </div>
                <h3 class="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                  ${project.title}
                </h3>
                <p class="mt-2.5 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  ${project.shortDescription}
                </p>
                <div class="mt-4 flex flex-wrap gap-1.5">${tags}</div>
              </div>
              <div class="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-2.5">
                ${demoAction(false)}
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  GitHub Repo
                </a>
                <span class="ml-auto inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                  Full Game Details
                  <svg class="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
                </span>
              </div>
            </div>
          </article>
        `;
      }

      // ===================================================================
      // TIER 3: Rank #3 VISAGE AI — MEDIUM (5/12 cols)
      // ===================================================================
      if (!isAllView || project.tier === 'rank3') {
        const spanClass = isAllView
          ? 'md:col-span-6 lg:col-span-5'
          : filtered.length === 1
            ? 'md:col-span-6 lg:col-span-12'
            : 'md:col-span-3 lg:col-span-6';
        const borderClass = project.badgeTone === 'violet'
          ? 'border-violet-500/35 hover:border-violet-400'
          : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400';
        const tags = project.techStack
          .slice(0, 4)
          .map(
            (tech) =>
              `<span class="rounded-md bg-slate-100 dark:bg-slate-800/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300">${tech}</span>`
          )
          .join('');
        const extraCount = project.techStack.length > 4
          ? `<span class="rounded-md bg-slate-100 dark:bg-slate-800/60 px-2 py-1 font-mono text-[11px] text-slate-500">+${project.techStack.length - 4}</span>`
          : '';

        return `
          <article
            data-project-id="${project.id}"
            tabindex="0"
            role="button"
            aria-label="Open details for ${project.title}"
            class="project-card group relative ${spanClass} flex flex-col overflow-hidden rounded-3xl border-[1.5px] ${borderClass} bg-white/90 dark:bg-slate-900/75 backdrop-blur-lg shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
          >
            <div class="relative overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80">
              <div class="transition-transform duration-500 group-hover:scale-[1.03]">
                ${buildProjectVisual(project, isAllView ? 'h-52' : 'h-56', false, project.id === 'god-seed' ? 'object-[center_62%]' : 'object-center')}
              </div>
              ${isAllView ? `<span class="rank-watermark absolute bottom-2 right-4 text-5xl font-bold text-violet-300/60 drop-shadow" aria-hidden="true">03</span>` : ''}
            </div>
            <div class="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  ${badge}
                  <span class="font-mono text-[11px] text-slate-400 dark:text-slate-500">${project.timeline}</span>
                </div>
                <h3 class="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                  ${project.title}
                </h3>
                <p class="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                  ${project.shortDescription}
                </p>
                <div class="mt-4 flex flex-wrap gap-1.5">${tags}${extraCount}</div>
              </div>
              <div class="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800/80 flex flex-wrap items-center gap-2.5">
                ${demoAction(false)}
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-violet-400 transition-colors">
                  GitHub
                </a>
                <span class="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                  Details →
                </span>
              </div>
            </div>
          </article>
        `;
      }

      // ===================================================================
      // TIER 4: Remaining 3 — COMPACT SMALL Cards (4/12 cols each)
      // ===================================================================
      const compactTags = project.techStack
        .slice(0, 3)
        .map(
          (tech) =>
            `<span class="rounded bg-slate-100 dark:bg-slate-800/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:text-slate-300">${tech}</span>`
        )
        .join('');
      const compactExtra = project.techStack.length > 3
        ? `<span class="rounded bg-slate-100 dark:bg-slate-800/60 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">+${project.techStack.length - 3}</span>`
        : '';

      return `
        <article
          data-project-id="${project.id}"
          tabindex="0"
          role="button"
          aria-label="Open details for ${project.title}"
          class="project-card group md:col-span-2 lg:col-span-4 flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white/80 dark:bg-slate-900/55 backdrop-blur shadow-sm hover:border-indigo-400/60 dark:hover:border-indigo-500/50 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <div class="overflow-hidden border-b border-slate-200/60 dark:border-slate-800/70">
            <div class="transition-transform duration-500 group-hover:scale-[1.03]">
              ${buildProjectVisual(project, 'h-36', true, 'object-center')}
            </div>
          </div>
          <div class="flex flex-1 flex-col p-4">
            <div class="flex items-center justify-between gap-2 mb-1.5">
              ${badge}
              <span class="font-mono text-[10px] text-slate-400 dark:text-slate-500">${project.timeline}</span>
            </div>
            <h3 class="font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              ${project.title}
            </h3>
            <p class="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
              ${project.shortDescription}
            </p>
            <div class="mt-2.5 flex flex-wrap gap-1">${compactTags}${compactExtra}</div>
            <div class="mt-3.5 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/70 flex items-center gap-2">
              ${demoAction(true)}
              <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" data-stop-modal class="inline-flex items-center rounded-xl border border-slate-300 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors">
                GitHub
              </a>
              <span class="ml-auto text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">More →</span>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Bind click & keyboard events to cards
  projectsGrid.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('[data-stop-modal]')) return;
      const project = PORTFOLIO_PROJECTS.find((p) => p.id === card.dataset.projectId);
      if (project) openProjectModal(project, card);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        if (event.target.closest('[data-stop-modal]')) return;
        event.preventDefault();
        const project = PORTFOLIO_PROJECTS.find((p) => p.id === card.dataset.projectId);
        if (project) openProjectModal(project, card);
      }
    });
  });

  bindSpotlightCards(projectsGrid);
}

function openProjectModal(project, triggerEl) {
  if (!modal) return;
  lastFocusedElement = triggerEl || document.activeElement;

  modalVisual.innerHTML = buildProjectVisual(
    project,
    'h-64 sm:h-80',
    false,
    project.id === 'god-seed' ? 'object-[center_68%]' : 'object-center'
  );
  modalCategory.textContent = project.categories.join(' · ');
  modalTimeline.textContent = project.timeline;
  modalTitle.textContent = project.title;
  modalSummary.textContent = project.shortDescription;
  modalProblem.textContent = project.problemSolved;

  if (project.badgeText) {
    const modalBadgeStyles = {
      emerald: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/15',
      amber: 'text-amber-700 dark:text-amber-300 bg-amber-500/15',
      violet: 'text-violet-700 dark:text-violet-300 bg-violet-500/15',
      lime: 'text-lime-700 dark:text-lime-300 bg-lime-500/15',
      cyan: 'text-cyan-700 dark:text-cyan-300 bg-cyan-500/15',
      sky: 'text-sky-700 dark:text-sky-300 bg-sky-500/15',
    };
    modalStatusBadge.className = `font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full ${modalBadgeStyles[project.badgeTone] || modalBadgeStyles.emerald}`;
    modalStatusBadge.textContent = project.badgeText;
  } else {
    modalStatusBadge.classList.add('hidden');
  }

  modalFeatures.innerHTML = project.features.map((item) => `<li>${item}</li>`).join('');
  modalTech.innerHTML = project.techStack
    .map((tech) => `<span class="skill-badge">${tech}</span>`)
    .join('');

  if (modalTechNote) {
    if (project.techNote) {
      modalTechNote.textContent = project.techNote;
      modalTechNote.classList.remove('hidden');
    } else {
      modalTechNote.textContent = '';
      modalTechNote.classList.add('hidden');
    }
  }

  if (project.liveUrl) {
    modalLiveLink.href = project.liveUrl;
    modalLiveLink.classList.remove('pointer-events-none', 'opacity-50', 'bg-slate-500', 'hover:bg-slate-500');
    modalLiveLink.classList.add('bg-indigo-600', 'hover:bg-indigo-500');
    modalLiveLink.innerHTML = `Live Demo <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg>`;
    modalLiveLink.removeAttribute('aria-disabled');
    modalLiveLink.removeAttribute('tabindex');
  } else {
    modalLiveLink.removeAttribute('href');
    modalLiveLink.classList.remove('bg-indigo-600', 'hover:bg-indigo-500');
    modalLiveLink.classList.add('pointer-events-none', 'opacity-60', 'bg-slate-500');
    modalLiveLink.textContent = 'Demo Coming Soon';
    modalLiveLink.setAttribute('aria-disabled', 'true');
    modalLiveLink.setAttribute('tabindex', '-1');
  }
  modalGithubLink.href = project.githubUrl;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modalCloseBtn?.focus();
}

function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

modalCloseBtn?.addEventListener('click', closeProjectModal);
modalBackdrop?.addEventListener('click', closeProjectModal);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('open')) {
    closeProjectModal();
  }
});

// Category filter click handlers
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    renderProjects(btn.dataset.filter || 'All');
  });
});

// Initial render
renderProjects('All');

// =========================================================================
// 7. ONE-CLICK COPY EMAIL BUTTON
// =========================================================================
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyEmailLabel = document.getElementById('copy-email-label');

copyEmailBtn?.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.email || '';
  if (!email) return;

  try {
    await navigator.clipboard.writeText(email);
  } catch {
    // Fallback for restricted/non-HTTPS contexts
    const tempInput = document.createElement('input');
    tempInput.value = email;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    tempInput.remove();
  }

  if (copyEmailLabel) {
    copyEmailLabel.textContent = 'Copied!';
    copyEmailBtn.classList.add('border-emerald-500', 'text-emerald-600', 'dark:text-emerald-400');
    setTimeout(() => {
      copyEmailLabel.textContent = 'Copy';
      copyEmailBtn.classList.remove('border-emerald-500', 'text-emerald-600', 'dark:text-emerald-400');
    }, 2000);
  }

  showToast(`Email copied: ${email}`);
});

// =========================================================================
// 7B. TOAST, BACK-TO-TOP & INTERACTIVE SPOTLIGHT HOVER
// =========================================================================
const toastEl = document.getElementById('toast');
const toastMessageEl = document.getElementById('toast-message');
let toastTimer = null;

function showToast(message) {
  if (!toastEl || !toastMessageEl) return;
  toastMessageEl.textContent = message;
  toastEl.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2600);
}

document.getElementById('back-to-top')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function bindSpotlightCards(scope = document) {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  scope.querySelectorAll('.spotlight-card, .project-card').forEach((card) => {
    card.classList.add('spotlight-card');
    if (card.dataset.spotlightBound) return;
    card.dataset.spotlightBound = 'true';
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
    });
  });
}

bindSpotlightCards();

// =========================================================================
// 8. CONTACT FORM CLIENT-SIDE VALIDATION & CONFIRMATION
//    To send real emails later, point fetch() to a Formspree/Web3Forms URL.
// =========================================================================
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('contact-name');
const emailInput = document.getElementById('contact-email');
const messageInput = document.getElementById('contact-message');
const errorName = document.getElementById('error-name');
const errorEmail = document.getElementById('error-email');
const errorMessage = document.getElementById('error-message');
const formSuccess = document.getElementById('form-success');

function setFieldError(input, errorEl, message) {
  if (!input || !errorEl) return;
  if (message) {
    input.classList.add('invalid');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
  } else {
    input.classList.remove('invalid');
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  }
}

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess?.classList.add('hidden');

  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const messageVal = messageInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let isValid = true;

  if (nameVal.length < 2) {
    setFieldError(nameInput, errorName, 'Please enter your name.');
    isValid = false;
  } else {
    setFieldError(nameInput, errorName, '');
  }

  if (!emailPattern.test(emailVal)) {
    setFieldError(emailInput, errorEmail, 'Please enter a valid email address.');
    isValid = false;
  } else {
    setFieldError(emailInput, errorEmail, '');
  }

  if (messageVal.length < 10) {
    setFieldError(messageInput, errorMessage, 'Please write a short message (at least 10 characters).');
    isValid = false;
  } else {
    setFieldError(messageInput, errorMessage, '');
  }

  if (!isValid) return;

  // Demo confirmation (replace with real endpoint submission if desired)
  contactForm.reset();
  formSuccess?.classList.remove('hidden');
});

// Clear field error as the user types
[
  [nameInput, errorName],
  [emailInput, errorEmail],
  [messageInput, errorMessage],
].forEach(([input, errorEl]) => {
  input?.addEventListener('input', () => setFieldError(input, errorEl, ''));
});

// =========================================================================
// 9. FOOTER CURRENT YEAR
// =========================================================================
const currentYearEl = document.getElementById('current-year');
if (currentYearEl) {
  currentYearEl.textContent = String(new Date().getFullYear());
}
