/* --------------------------------------------------------------------------
       1. SCROLL PROGRESS & SPOTLIGHT GLOW
       -------------------------------------------------------------------------- */
    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      document.getElementById('progress-bar').style.width = scrolled + '%';

      const navbar = document.getElementById('navbar');
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

    const spotlight = document.getElementById('spotlight-glow');
    const heroBox = document.getElementById('hero-character-box');
    const heroImg = document.getElementById('hero-character-img');

    document.addEventListener('mousemove', (e) => {
      if (spotlight) {
        spotlight.style.left = e.clientX + 'px';
        spotlight.style.top = e.clientY + 'px';
      }
      if (heroBox && heroImg && window.innerWidth > 768) {
        const rect = heroBox.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.5)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
        heroBox.style.transform = `perspective(900px) rotateY(${(dx * 5.5).toFixed(2)}deg) rotateX(${(-dy * 5.5).toFixed(2)}deg)`;
        heroImg.style.transform = `scale(1.04) translate(${(dx * 6).toFixed(2)}px, ${(dy * 5).toFixed(2)}px)`;
      }
    });

    document.addEventListener('mouseleave', () => {
      if (heroBox) heroBox.style.transform = '';
      if (heroImg) heroImg.style.transform = '';
    });

    /* --------------------------------------------------------------------------
       2. SUNFLOWER LIGHT / DARK THEME SWITCH
       -------------------------------------------------------------------------- */
    function updateCordLabel(theme) {
      const label = document.getElementById('cord-label');
      if (label) {
        label.textContent = theme === 'dark' ? 'LIGHT MODE' : 'DARK MODE';
      }
    }

    function toggleTheme() {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('portfolio_theme', next);
      updateCordLabel(next);

      const cord = document.getElementById('theme-cord-switch');
      if (cord) {
        cord.classList.add('toggled');
        setTimeout(() => cord.classList.remove('toggled'), 240);
      }

      try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(next === 'dark' ? 320 : 540, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
      } catch (e) {}
    }

    const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateCordLabel(savedTheme);

    const cordSwitchEl = document.getElementById('theme-cord-switch');
    if (cordSwitchEl) {
      cordSwitchEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });
    }

    /* --------------------------------------------------------------------------
       3. TACTILE ROLE SWITCHER
       -------------------------------------------------------------------------- */
    const roles = [
      "Full-Stack Systems Engineer ⚡",
      "Autonomous AI Agent Developer 🤖",
      "Backend & Cloud Architect ☁️",
      "Data Science & EDA Builder 📊"
    ];
    let roleIdx = 0;

    function flipRole(index) {
      const display = document.getElementById('role-display-box');
      if (!display) return;
      display.classList.add('switching');
      setTimeout(() => {
        display.textContent = roles[index];
        display.classList.remove('switching');
      }, 250);
    }

    function flipRoleManually() {
      roleIdx = (roleIdx + 1) % roles.length;
      flipRole(roleIdx);
    }

    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      flipRole(roleIdx);
    }, 3800);

    /* --------------------------------------------------------------------------
       4. UPGRADED ARCHITECTURE PORTAL CHAMBER CONTROLLER
       -------------------------------------------------------------------------- */
    const portalData = [
      {
        portalId: 0,
        portalTitle: "Full-Stack Platforms & Responsive Apps",
        portalColor: "#38bdf8",
        projects: [
          {
            tabLabel: "TaskFlow Platform",
            tagline: "Live Dual-Service Cloud Architecture",
            title: "TaskFlow Kanban & Raw SQL API",
            desc: "Designed and shipped a fast productivity application on Render. Uses React 18 with Vite for optimistic client-side UI updates connected to a Flask 3.0 REST backend executing parameterized raw SQL over SQLite 3 with a Pytest suite.",
            specs: [
              "Decoupled React 18 SPA client + Flask 3.0 REST backend on Render Cloud",
              "Optimistic UI state updates with parameterized raw SQL (zero ORM bloat)",
              "Automated Pytest integration tests and auto-seeding board pipeline"
            ],
            liveUrl: "https://taskflow-nwym.onrender.com",
            liveText: "Launch Live App ↗",
            apiUrl: "https://taskflow-1-7apv.onrender.com",
            apiText: "Live API ↗",
            ghUrl: "https://github.com/keerthana22r-oss/taskflow",
            coldStartNote: "⏱ Render free tier — allow ~30s on initial wake-up",
            visual: "kanban"
          },
          {
            tabLabel: "Collaborative Editor",
            tagline: "WebSockets · Redis Pub/Sub · Yjs CRDTs",
            title: "Real-Time Collaborative Document Editor",
            desc: "Multi-user document editing platform combining Tiptap/React and Yjs CRDTs for conflict-free concurrent edits, backed by Django Channels WebSockets, Redis Pub/Sub, JWT authentication, PostgreSQL persistence, and automated tests.",
            specs: [
              "Live multi-cursor presence & autosave over Django Channels + Redis",
              "JWT auth, document CRUD APIs & role-based sharing permissions (DRF)",
              "Automated test suite covering registration, login, CRUD & permissions"
            ],
            liveUrl: "https://github.com/keerthana22r-oss/collab-editor",
            liveText: "View Repository ↗",
            ghUrl: "https://github.com/keerthana22r-oss/collab-editor",
            visual: "collab"
          },
          {
            tabLabel: "Foodies Gourmet Cart",
            tagline: "High-Performance Client Application",
            title: "Foodies E-Commerce Ordering Storefront",
            desc: "Interactive culinary web storefront featuring responsive real-time cart state management, glassmorphic UI design, subtotal computation, and zero-dependency vanilla JavaScript deployed on GitHub Pages.",
            specs: [
              "Reactive client-side cart persistence with zero runtime framework bloat",
              "Micro-animations and smooth category scrolling for touch and desktop",
              "Mobile-first responsive layout with fast client rendering"
            ],
            liveUrl: "https://keerthana22r-oss.github.io/Foodies-food-cart_webpage/",
            liveText: "Launch Live App ↗",
            ghUrl: "https://github.com/keerthana22r-oss/Foodies-food-cart_webpage",
            visual: "foodcart"
          }
        ]
      },
      {
        portalId: 1,
        portalTitle: "Autonomous AI Agents & Reasoning Loops",
        portalColor: "#818cf8",
        projects: [
          {
            tabLabel: "AI Coding Agent",
            tagline: "ReAct Agent Loop & Self-Healing Synthesis",
            title: "Autonomous Tool-Using Coding Agent",
            desc: "Constructs multi-turn autonomous agent loops using Gemini and Claude LLM APIs, going beyond basic completions with self-directed tool calling: file system manipulation, AST parsing, automated test verification, and self-healing syntax execution.",
            specs: [
              "ReAct loop implementation: Thought -> Tool Action -> Observation -> Response",
              "Automated self-healing execution loop correcting syntax errors dynamically",
              "Safety-enforced sandbox with bounded tool permissions and git diff logging"
            ],
            liveUrl: "https://github.com/keerthana22r-oss/ai-agent",
            liveText: "View Repository ↗",
            ghUrl: "https://github.com/keerthana22r-oss/ai-agent",
            visual: "agent-flow"
          }
        ]
      },
      {
        portalId: 2,
        portalTitle: "FinTech & Capstone Simulation",
        portalColor: "#f59e0b",
        projects: [
          {
            tabLabel: "Wealthora FinTech",
            tagline: "Cloud Personal Finance Intelligence",
            title: "Wealthora Financial Intelligence Platform",
            desc: "Personal finance manager built with Django 4.2 LTS, Bootstrap 5, Chart.js, and ReportLab PDF export — running on MySQL locally and auto-provisioned PostgreSQL on Render Cloud via render.yaml.",
            specs: [
              "Automated PostgreSQL provisioning via render.yaml (with MySQL local support)",
              "WhiteNoise static asset pipeline for fast cached production delivery",
              "Interactive Chart.js cashflow analytics, budgets & CSV/PDF reporting"
            ],
            liveUrl: "https://wealthora-g58m.onrender.com",
            liveText: "Launch Live App ↗",
            ghUrl: "https://github.com/keerthana22r-oss/wealthora",
            coldStartNote: "⏱ Render free tier — allow ~30s on initial wake-up",
            visual: "fintech"
          },
          {
            tabLabel: "AI Interview Simulation",
            tagline: "QSpiders Capstone Project",
            title: "AI Interview Simulation & Feedback Engine",
            desc: "A full-stack candidate evaluation platform built at QSpiders as a capstone project. Conducts multi-turn technical and behavioral mock interviews with live Claude evaluation rubrics and structured feedback reports.",
            specs: [
              "Multi-turn interview orchestrator with dynamic difficulty adaptation",
              "Claude API rubric evaluation across technical accuracy, communication, and tone",
              "Comprehensive candidate feedback telemetry and scoring breakdowns"
            ],
            liveUrl: "https://github.com/keerthana22r-oss/ai-interview-simulation--engine",
            liveText: "View Repository ↗",
            ghUrl: "https://github.com/keerthana22r-oss/ai-interview-simulation--engine",
            visual: "interview"
          }
        ]
      },
      {
        portalId: 3,
        portalTitle: "Data Science & Exploratory Analytics",
        portalColor: "#34d399",
        projects: [
          {
            tabLabel: "Amazon Bestsellers EDA",
            tagline: "Streamlit Cloud Data Science",
            title: "Amazon Bestselling Books Statistical Analysis",
            desc: "End-to-end data analytics platform investigating 10+ years of Amazon book market records. Utilizes Python, Pandas, Matplotlib, and Streamlit Cloud to analyze price elasticity, rating shifts, and author popularity trajectories.",
            specs: [
              "Multi-parameter filtering by genre, rating brackets, and price points",
              "Statistical distribution modeling with correlation heatmaps and boxplots",
              "Serverless deployment on Streamlit Cloud with real-time slicing"
            ],
            liveUrl: "https://amazon-bestselling-books.streamlit.app/",
            liveText: "Launch Live App ↗",
            ghUrl: "https://github.com/keerthana22r-oss/amazon-bestselling-books",
            visual: "analytics"
          }
        ]
      }
    ];

    let currentPortalIdx = 0;
    let currentProjectIdx = 0;
    let currentVisualMode = 'preview';

    // Interactive Preview States
    const previewState = {
      kanbanTasks: [
        { id: 1, title: 'Design API schema', tag: 'Urgent', pill: 'pill-urgent', col: 'todo' },
        { id: 2, title: 'Auth middleware', tag: 'Medium', pill: 'pill-medium', col: 'todo' },
        { id: 3, title: 'React Vite client', tag: 'Urgent', pill: 'pill-urgent', col: 'doing' },
        { id: 4, title: 'Raw SQL queries', tag: 'Medium', pill: 'pill-medium', col: 'doing' },
        { id: 5, title: 'Render deploy', tag: 'Shipped', pill: 'pill-low', col: 'done' },
        { id: 6, title: 'CORS config', tag: 'Shipped', pill: 'pill-low', col: 'done' }
      ],
      foodCart: [
        { id: 'burger', emoji: '🍔', name: 'Smash Burger', price: 249, qty: 1 },
        { id: 'pizza', emoji: '🍕', name: 'Margherita', price: 199, qty: 1 },
        { id: 'tacos', emoji: '🌮', name: 'Loaded Tacos', price: 179, qty: 0 },
        { id: 'ramen', emoji: '🍜', name: 'Spicy Ramen', price: 299, qty: 1 }
      ],
      agentStep: 1,
      fintechRange: 'monthly',
      interviewRound: 'technical',
      edaGenre: 'all',
      collabSavedIdx: 0
    };

    function selectPortal(portalIndex, shouldScroll = true) {
      currentPortalIdx = portalIndex;
      currentProjectIdx = 0;
      const defaultType = portalData[portalIndex].projects[0].visual;
      currentVisualMode = defaultType === 'agent-flow' ? 'workflow' : 'preview';

      // Update door cards active states
      document.querySelectorAll('.door-unit-card').forEach((card, i) => {
        const pill = card.querySelector('.door-status-pill');
        if (i === portalIndex) {
          card.classList.add('active');
          if (pill) pill.textContent = 'OPEN & ACTIVE';
        } else {
          card.classList.remove('active');
          if (pill) pill.textContent = 'CLICK TO OPEN';
        }
      });

      renderChamberContent();

      if (shouldScroll) {
        const chamber = document.getElementById('portal-chamber-display');
        if (chamber) {
          const yOffset = -90;
          const y = chamber.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }

    function switchProjectTab(projectIndex) {
      currentProjectIdx = projectIndex;
      const type = portalData[currentPortalIdx].projects[projectIndex].visual;
      currentVisualMode = type === 'agent-flow' ? 'workflow' : 'preview';
      renderChamberContent();
    }

    function switchVisualMode(mode) {
      currentVisualMode = mode;
      renderChamberContent();
    }

    function moveKanbanTask(taskId) {
      const order = ['todo', 'doing', 'done'];
      const task = previewState.kanbanTasks.find(t => t.id === taskId);
      if (task) {
        task.col = order[(order.indexOf(task.col) + 1) % order.length];
        renderChamberContent();
      }
    }

    function updateCartQty(itemId, delta) {
      const item = previewState.foodCart.find(i => i.id === itemId);
      if (item) {
        item.qty = Math.max(0, Math.min(9, item.qty + delta));
        renderChamberContent();
      }
    }

    function setAgentStep(step) {
      previewState.agentStep = step;
      renderChamberContent();
    }

    function setFintechRange(range) {
      previewState.fintechRange = range;
      renderChamberContent();
    }

    function setInterviewRound(round) {
      previewState.interviewRound = round;
      renderChamberContent();
    }

    function setEdaGenre(genre) {
      previewState.edaGenre = genre;
      renderChamberContent();
    }

    function toggleCollabSync() {
      previewState.collabSavedIdx = (previewState.collabSavedIdx + 1) % 3;
      renderChamberContent();
    }

    function renderChamberContent() {
      const portal = portalData[currentPortalIdx];
      const project = portal.projects[currentProjectIdx] || portal.projects[0];
      const chamber = document.getElementById('portal-chamber-display');
      if (!chamber) return;

      chamber.style.setProperty('--active-portal-color', portal.portalColor);

      const tabsHtml = portal.projects.length > 1 ? `
        <div class="chamber-tabs-nav">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--text-muted); margin-right: 0.5rem;">Select Project:</span>
          ${portal.projects.map((p, i) => `
            <button class="chamber-tab-btn ${i === currentProjectIdx ? 'active' : ''}" onclick="switchProjectTab(${i})">
              ${p.tabLabel}
            </button>
          `).join('')}
        </div>
      ` : '';

      chamber.innerHTML = `
        ${tabsHtml}
        <div class="chamber-body-grid">
          <div>
            <div class="chamber-tagline">${project.tagline}</div>
            <h3 class="chamber-title">${project.title}</h3>
            <p class="chamber-desc">${project.desc}</p>
            <ul class="chamber-specs-list">
              ${project.specs.map(s => `<li>${s}</li>`).join('')}
            </ul>
            <div class="chamber-btn-row">
              <a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-glow" style="padding: 0.8rem 1.8rem; font-size: 0.9rem;">
                ${project.liveText}
              </a>
              ${project.apiUrl ? `
                <a href="${project.apiUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="padding: 0.8rem 1.4rem; font-size: 0.9rem;">
                  ${project.apiText}
                </a>
              ` : ''}
              ${project.ghUrl && project.ghUrl !== project.liveUrl ? `
                <a href="${project.ghUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline" style="padding: 0.8rem 1.6rem; font-size: 0.9rem;">
                  GitHub Repository ↗
                </a>
              ` : ''}
            </div>
            ${project.coldStartNote ? `<span class="cold-start-note">${project.coldStartNote}</span>` : ''}
          </div>

          <div>
            ${renderProjectVisual(project.visual, portal.portalColor)}
          </div>
        </div>
      `;
    }

    /* --------------------------------------------------------------------------
       INTERACTIVE LIVE UI PREVIEWS & ARCHITECTURE WORKFLOWS
       -------------------------------------------------------------------------- */
    function renderProjectVisual(type, accentColor) {
      const modeLabelA = type === 'agent-flow' ? 'Trace' : 'Live UI';
      const browserBar = `
        <div class="mockup-browser-bar">
          <div class="mockup-dots">
            <div class="m-dot m-red"></div>
            <div class="m-dot m-yel"></div>
            <div class="m-dot m-grn"></div>
          </div>
          <div class="mockup-url-bar">${getVisualUrl(type)}</div>
          <div class="mockup-mode-switch" role="tablist" aria-label="Visual mode toggle">
            <button class="mockup-mode-btn ${currentVisualMode === 'preview' ? 'active' : ''}" onclick="switchVisualMode('preview')">${modeLabelA}</button>
            <button class="mockup-mode-btn ${currentVisualMode === 'workflow' ? 'active' : ''}" onclick="switchVisualMode('workflow')">Workflow</button>
          </div>
          <div class="mockup-status-dot" title="Active system"></div>
        </div>`;

      const bodyHtml = currentVisualMode === 'workflow'
        ? renderWorkflowPipeline(type)
        : getVisualContent(type, accentColor);

      return `
        <div class="project-visual-mockup">
          ${browserBar}
          <div class="mockup-content">
            ${bodyHtml}
          </div>
        </div>`;
    }

    function getVisualUrl(type) {
      const urls = {
        'kanban': 'taskflow-nwym.onrender.com',
        'collab': 'github.com/keerthana22r-oss/collab-editor',
        'foodcart': 'keerthana22r-oss.github.io/Foodies-food-cart',
        'agent-flow': 'github.com/keerthana22r-oss/ai-agent',
        'fintech': 'wealthora-g58m.onrender.com',
        'interview': 'ai-interview-simulation-engine',
        'analytics': 'amazon-bestselling-books.streamlit.app'
      };
      return urls[type] || '';
    }

    function renderWorkflowPipeline(type) {
      const pipelines = {
        'kanban': [
          { icon: '⚛️', title: 'React 18 + Vite UI', desc: 'Optimistic board card mutation on drag/click', badge: 'Client' },
          { icon: '🔗', title: 'HTTPS PATCH /api/tasks/', desc: 'Decoupled REST request to Render API service', badge: 'REST API' },
          { icon: '🌶️', title: 'Flask 3.0 API Layer', desc: 'Blueprint routing & request validation', badge: 'Backend' },
          { icon: '🗄️', title: 'SQLite 3 + Pytest', desc: 'Parameterized raw SQL joins & integration tests', badge: 'Database' }
        ],
        'collab': [
          { icon: '📝', title: 'Tiptap + React 18 UI', desc: 'Rich-text editing & live remote cursor presence', badge: 'Client' },
          { icon: '🧬', title: 'Yjs CRDT Delta Engine', desc: 'Conflict-free state merge across concurrent editors', badge: 'CRDT Sync' },
          { icon: '🔌', title: 'Django Channels + JWT', desc: 'Authenticated WebSocket rooms & role sharing', badge: 'WebSocket' },
          { icon: '⚡', title: 'Redis Pub/Sub Layer', desc: 'Low-latency room broadcast across connected peers', badge: 'Channel Layer' },
          { icon: '🗄️', title: 'PostgreSQL + Test Suite', desc: 'Autosaved documents & automated auth/CRUD tests', badge: 'Verified' }
        ],
        'foodcart': [
          { icon: '🍔', title: 'Menu Catalog Action', desc: 'User taps + or − on culinary item card', badge: 'DOM Event' },
          { icon: '🛒', title: 'CartEngine State', desc: 'Updates item quantities & active cart array', badge: 'ES6 State' },
          { icon: '🧮', title: 'Subtotal Calculator', desc: 'Recomputes order count & live ₹ total', badge: 'Reactive' },
          { icon: '💾', title: 'localStorage Persistence', desc: 'Saves cart state cleanly across reloads', badge: 'Storage' }
        ],
        'agent-flow': [
          { icon: '🧑‍💻', title: '1. User Objective', desc: 'Task goal ingested with bounded workspace rules', badge: 'Input' },
          { icon: '🧠', title: '2. ReAct Reasoner (Gemini / Claude)', desc: 'Generates Thought + structured Tool Action', badge: 'LLM Loop' },
          { icon: '🔧', title: '3. AST Parser & File Sandbox', desc: 'Inspects definitions & applies targeted diff', badge: 'Tool Call' },
          { icon: '🧪', title: '4. Automated Test Verifier', desc: 'Runs test suite; self-heals on syntax/assert fail', badge: 'Verify' },
          { icon: '✅', title: '5. Verified Git Patch', desc: 'Returns clean diff after passing checks', badge: 'Complete' }
        ],
        'fintech': [
          { icon: '🌐', title: 'Client Financial Entry', desc: 'Income, expense & category updates via HTTPS', badge: 'UI / Chart.js' },
          { icon: '⚡', title: 'Gunicorn + WhiteNoise', desc: 'Compressed cached static delivery on Render', badge: 'WSGI Server' },
          { icon: '🔐', title: 'Django 4.2 LTS Core', desc: 'Budget forecasting & AES-256 encrypted fields', badge: 'Business Logic' },
          { icon: '🗄️', title: 'Render IaC (render.yaml)', desc: 'Auto-provisioned PostgreSQL DATABASE_URL', badge: 'PostgreSQL' }
        ],
        'interview': [
          { icon: '🎙️', title: 'Multi-Turn Question Flow', desc: 'Technical & behavioral prompt progression', badge: 'Orchestrator' },
          { icon: '✍️', title: 'Candidate Response Capture', desc: 'Stores structured turn context in Django/SQLite', badge: 'Session' },
          { icon: '🤖', title: 'Claude API Rubric Engine', desc: 'Evaluates depth, clarity, code & communication', badge: 'AI Scoring' },
          { icon: '📊', title: 'Chart.js Feedback Telemetry', desc: 'Renders score breakdown & actionable summary', badge: 'Report' }
        ],
        'analytics': [
          { icon: '📄', title: '10-Year Bestseller Dataset', desc: 'Historical pricing, user ratings & genre records', badge: 'CSV Source' },
          { icon: '🐼', title: 'Pandas Aggregation & Binning', desc: 'Quantile tiers, correlation & genre slicing', badge: 'Pipeline' },
          { icon: '📈', title: 'Matplotlib & Seaborn Plots', desc: 'Elasticity scatter, boxplots & heatmaps', badge: 'Visuals' },
          { icon: '☁️', title: 'Streamlit Cloud App', desc: 'Live interactive sidebar filter slicing', badge: 'Production' }
        ]
      };

      const steps = pipelines[type] || [];
      return `
        <div class="workflow-pipeline-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.25rem;">
            <span style="font-family:var(--font-mono);font-size:0.62rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.06em;">
              ${type === 'agent-flow' ? 'Interactive ReAct Agent Pipeline (Click any stage)' : 'System Architecture Workflow'}
            </span>
            <span style="font-family:var(--font-mono);font-size:0.58rem;color:var(--accent-emerald);">● END-TO-END FLOW</span>
          </div>
          ${steps.map((s, idx) => `
            <div class="workflow-step-card ${type === 'agent-flow' && previewState.agentStep === idx + 1 ? 'active-node' : ''}"
                 ${type === 'agent-flow' ? `onclick="setAgentStep(${idx + 1})"` : ''}>
              <div class="workflow-step-icon">${s.icon}</div>
              <div class="workflow-step-body">
                <div class="workflow-step-title">${s.title}</div>
                <div class="workflow-step-desc">${s.desc}</div>
              </div>
              <span class="workflow-step-badge">${s.badge}</span>
            </div>
            ${idx < steps.length - 1 ? '<div class="workflow-connector">↓</div>' : ''}
          `).join('')}
        </div>`;
    }

    function getVisualContent(type, accent) {
      switch(type) {
        case 'kanban': return renderKanbanMockup();
        case 'collab': return renderCollabMockup();
        case 'foodcart': return renderFoodCartMockup();
        case 'agent-flow': return renderAgentTraceMockup();
        case 'fintech': return renderFintechMockup();
        case 'interview': return renderInterviewMockup();
        case 'analytics': return renderAnalyticsMockup();
        default: return '';
      }
    }

    function renderCollabMockup() {
      const revisions = [
        {
          sync: 'Yjs CRDT · Synced v14',
          line2: 'WebSocket layer broadcasts deltas via Redis Pub/Sub',
          cursor2: 'Reviewer · Editing'
        },
        {
          sync: 'Yjs CRDT · Merged v15',
          line2: 'JWT + role-based sharing verified across automated tests',
          cursor2: 'Reviewer · Merged ✓'
        },
        {
          sync: 'PostgreSQL · Saved v16',
          line2: 'Zero-conflict concurrent merge persisted with autosave',
          cursor2: 'All Peers Synced'
        }
      ];
      const cur = revisions[previewState.collabSavedIdx] || revisions[0];

      return `
        <div class="collab-mockup">
          <div class="collab-presence-bar">
            <div class="collab-avatars">
              <span class="collab-user-pill" style="background:rgba(56,189,248,0.14);color:#38bdf8;border:1px solid rgba(56,189,248,0.3);">● Keerthana (Owner)</span>
              <span class="collab-user-pill" style="background:rgba(52,211,153,0.14);color:#34d399;border:1px solid rgba(52,211,153,0.3);">● ${cur.cursor2}</span>
            </div>
            <button class="analytics-filter-chip active-filter" style="cursor:pointer;" onclick="toggleCollabSync()">Simulate Edit ↻</button>
          </div>
          <div class="collab-doc-area">
            <div style="font-family:var(--font-display);font-weight:800;font-size:0.88rem;margin-bottom:0.4rem;">
              # Architecture Spec.md <span class="collab-cursor-tag" style="background:#38bdf8;">Keerthana</span>
            </div>
            <div style="color:var(--text-secondary);font-size:0.74rem;margin-bottom:0.45rem;">
              Tiptap editor binds Y.Doc updates directly to Django Channels WebSockets.
            </div>
            <div style="padding:0.45rem 0.6rem;border-left:2px solid #34d399;background:rgba(52,211,153,0.08);border-radius:0 6px 6px 0;font-size:0.74rem;">
              ${cur.line2} <span class="collab-cursor-tag" style="background:#34d399;">CRDT</span>
            </div>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;font-family:var(--font-mono);font-size:0.6rem;color:var(--text-muted);">
            <span>Role: Editor · JWT Valid</span>
            <span style="color:var(--accent-emerald);">● ${cur.sync}</span>
          </div>
        </div>`;
    }

    function renderKanbanMockup() {
      const cols = [
        { key: 'todo', label: '📋 To Do', color: '#f43f5e' },
        { key: 'doing', label: '⚡ Doing', color: '#38bdf8' },
        { key: 'done', label: '✅ Done', color: '#34d399' }
      ];
      return `
        <div style="font-family:var(--font-mono);font-size:0.6rem;color:var(--text-muted);margin-bottom:0.5rem;display:flex;justify-content:space-between;">
          <span>Interactive Board · Click any card to move status</span>
          <span style="color:var(--accent-emerald);">Optimistic UI ●</span>
        </div>
        <div class="kanban-mockup">
          ${cols.map(col => {
            const items = previewState.kanbanTasks.filter(t => t.col === col.key);
            return `
              <div class="kanban-col">
                <div class="kanban-col-header" style="color: ${col.color};">
                  ${col.label} <span style="opacity:0.6; font-size:0.58rem; margin-left:auto;">${items.length}</span>
                </div>
                ${items.map(t => `
                  <div class="kanban-card-mini" style="cursor:pointer; ${col.key === 'doing' ? 'border-left: 2px solid #38bdf8;' : ''} ${col.key === 'done' ? 'opacity: 0.8;' : ''}" onclick="moveKanbanTask(${t.id})" title="Click to advance stage">
                    <div class="kanban-card-title">${t.title}</div>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.25rem;">
                      <span class="kanban-card-pill ${t.pill}">${col.key === 'done' ? 'Shipped' : t.tag}</span>
                      <span style="font-size:0.6rem;color:var(--text-muted);">→</span>
                    </div>
                  </div>
                `).join('')}
              </div>`;
          }).join('')}
        </div>`;
    }

    function renderFoodCartMockup() {
      const totalItems = previewState.foodCart.reduce((acc, item) => acc + item.qty, 0);
      const totalPrice = previewState.foodCart.reduce((acc, item) => acc + item.price * item.qty, 0);
      return `
        <div class="foodcart-mockup">
          <div style="font-family:var(--font-display);font-size:0.88rem;font-weight:800;color:var(--text-primary);display:flex;align-items:center;gap:0.4rem;">
            🍕 Foodies Interactive Menu
            <span style="font-family:var(--font-mono);font-size:0.58rem;color:var(--accent-gold);margin-left:auto;">Tap + / − to test cart</span>
          </div>
          <div class="foodcart-menu-grid">
            ${previewState.foodCart.map(item => `
              <div class="food-item-card">
                <div class="food-emoji">${item.emoji}</div>
                <div class="food-info">
                  <div class="food-name">${item.name}</div>
                  <div class="food-price">₹${item.price}</div>
                </div>
                <div style="display:flex;align-items:center;gap:4px;">
                  <button class="food-add-btn" style="border:none;cursor:pointer;background:var(--bg-card);color:var(--text-primary);border:1px solid var(--border-subtle);" onclick="updateCartQty('${item.id}', -1)" aria-label="Remove ${item.name}">−</button>
                  <span style="font-family:var(--font-mono);font-size:0.68rem;font-weight:700;min-width:12px;text-align:center;">${item.qty}</span>
                  <button class="food-add-btn" style="border:none;cursor:pointer;" onclick="updateCartQty('${item.id}', 1)" aria-label="Add ${item.name}">+</button>
                </div>
              </div>
            `).join('')}
          </div>
          <div class="foodcart-summary">
            <div class="cart-badge">
              🛒 Cart Items <div class="cart-count">${totalItems}</div>
            </div>
            <div class="cart-total">₹${totalPrice}</div>
          </div>
        </div>`;
    }

    function renderAgentTraceMockup() {
      const traces = [
        { step: '01', stage: 'THOUGHT', detail: 'Locate parser error & inspect AST tree', status: 'DONE', color: '#818cf8' },
        { step: '02', stage: 'ACTION', detail: 'patch_file(path, surgical_diff)', status: 'APPLIED', color: '#38bdf8' },
        { step: '03', stage: 'OBSERVE', detail: 'Run pytest verification in sandbox', status: 'CHECKED', color: '#f59e0b' },
        { step: '04', stage: 'RESULT', detail: 'All syntax & unit checks verified green', status: 'PASS ✓', color: '#34d399' }
      ];
      return `
        <div class="workflow-pipeline-card">
          <div style="font-family:var(--font-mono);font-size:0.62rem;color:var(--text-muted);margin-bottom:0.35rem;display:flex;justify-content:space-between;">
            <span>SANDBOXED AGENT EXECUTION TRACE</span>
            <span style="color:var(--accent-emerald);">GUARDRAILS ACTIVE</span>
          </div>
          ${traces.map(t => `
            <div class="workflow-step-card">
              <div class="workflow-step-icon" style="font-family:var(--font-mono);font-size:0.68rem;font-weight:800;color:${t.color};">${t.step}</div>
              <div class="workflow-step-body">
                <div class="workflow-step-title" style="color:${t.color};">${t.stage}</div>
                <div class="workflow-step-desc">${t.detail}</div>
              </div>
              <span class="workflow-step-badge" style="color:${t.color};border-color:${t.color};background:transparent;">${t.status}</span>
            </div>
          `).join('')}
        </div>`;
    }

    function renderFintechMockup() {
      const isQ = previewState.fintechRange === 'quarterly';
      const stats = isQ
        ? { inc: '₹73.5K', exp: '₹24.6K', sav: '₹48.9K', path: 'M0 64 L40 52 L80 48 L120 34 L160 36 L200 22 L240 18 L300 10' }
        : { inc: '₹24.5K', exp: '₹8.2K', sav: '₹16.3K', path: 'M0 60 L30 50 L60 55 L90 35 L120 40 L150 25 L180 30 L210 15 L240 20 L270 10 L300 12' };

      return `
        <div class="fintech-mockup">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <span style="font-family:var(--font-mono);font-size:0.6rem;color:var(--text-muted);">ILLUSTRATIVE DASHBOARD PREVIEW</span>
            <div style="display:flex;gap:0.3rem;">
              <button class="analytics-filter-chip ${!isQ ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setFintechRange('monthly')">Monthly</button>
              <button class="analytics-filter-chip ${isQ ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setFintechRange('quarterly')">Quarterly</button>
            </div>
          </div>
          <div class="fintech-stat-row">
            <div class="fintech-stat-card">
              <div class="fintech-stat-value" style="color:#34d399;">${stats.inc}</div>
              <div class="fintech-stat-label">Income</div>
            </div>
            <div class="fintech-stat-card">
              <div class="fintech-stat-value" style="color:#f43f5e;">${stats.exp}</div>
              <div class="fintech-stat-label">Expenses</div>
            </div>
            <div class="fintech-stat-card">
              <div class="fintech-stat-value" style="color:#38bdf8;">${stats.sav}</div>
              <div class="fintech-stat-label">Savings</div>
            </div>
          </div>
          <div class="fintech-chart-area">
            <div class="fintech-chart-title">📈 ${isQ ? 'Quarterly' : 'Monthly'} Cashflow Forecast (Chart.js)</div>
            <svg width="100%" height="74" viewBox="0 0 300 80" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cashGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#34d399" stop-opacity="0.3"/>
                  <stop offset="100%" stop-color="#34d399" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <path d="${stats.path} L300 80 L0 80Z" fill="url(#cashGrad)"/>
              <path d="${stats.path}" fill="none" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="240" cy="18" r="4" fill="#34d399" stroke="var(--bg-panel)" stroke-width="2"/>
            </svg>
          </div>
          <div style="display:flex;gap:0.5rem;">
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.45rem;text-align:center;">
              <div style="font-size:0.58rem;color:var(--text-muted);font-family:var(--font-mono);">FOOD</div>
              <div style="font-size:0.82rem;font-weight:700;color:#f59e0b;">34%</div>
            </div>
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.45rem;text-align:center;">
              <div style="font-size:0.58rem;color:var(--text-muted);font-family:var(--font-mono);">RENT</div>
              <div style="font-size:0.82rem;font-weight:700;color:#818cf8;">28%</div>
            </div>
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.45rem;text-align:center;">
              <div style="font-size:0.58rem;color:var(--text-muted);font-family:var(--font-mono);">UTILS</div>
              <div style="font-size:0.82rem;font-weight:700;color:#38bdf8;">18%</div>
            </div>
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.45rem;text-align:center;">
              <div style="font-size:0.58rem;color:var(--text-muted);font-family:var(--font-mono);">SAVED</div>
              <div style="font-size:0.82rem;font-weight:700;color:#34d399;">20%</div>
            </div>
          </div>
        </div>`;
    }

    function renderInterviewMockup() {
      const isBeh = previewState.interviewRound === 'behavioral';
      const score = isBeh ? '93.2' : '91.4';
      const bars = isBeh
        ? [
            { label: 'Clarity & Tone', val: 96, grad: 'linear-gradient(90deg,#34d399,#38bdf8)' },
            { label: 'STAR Structure', val: 94, grad: 'linear-gradient(90deg,#38bdf8,#818cf8)' },
            { label: 'Leadership', val: 90, grad: 'linear-gradient(90deg,#f59e0b,#f43f5e)' },
            { label: 'Ownership', val: 93, grad: 'linear-gradient(90deg,#818cf8,#34d399)' }
          ]
        : [
            { label: 'Tech Depth', val: 92, grad: 'linear-gradient(90deg,#38bdf8,#818cf8)' },
            { label: 'Communication', val: 95, grad: 'linear-gradient(90deg,#34d399,#38bdf8)' },
            { label: 'Problem Solving', val: 88, grad: 'linear-gradient(90deg,#f59e0b,#f43f5e)' },
            { label: 'Code Quality', val: 90, grad: 'linear-gradient(90deg,#818cf8,#34d399)' }
          ];

      return `
        <div class="interview-mockup">
          <div style="display:flex;gap:0.4rem;justify-content:center;">
            <button class="analytics-filter-chip ${!isBeh ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setInterviewRound('technical')">Technical Stage</button>
            <button class="analytics-filter-chip ${isBeh ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setInterviewRound('behavioral')">Behavioral Stage</button>
          </div>
          <div class="interview-score-overall">
            <div style="font-family:var(--font-mono);font-size:0.62rem;color:var(--text-muted);margin-bottom:0.15rem;">CLAUDE RUBRIC EVALUATION PREVIEW</div>
            <div class="interview-big-score">${score}</div>
            <div style="font-family:var(--font-mono);font-size:0.6rem;color:var(--accent-emerald);margin-top:0.1rem;">⭐ Adaptive Evaluation Complete</div>
          </div>
          <div style="background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:10px;padding:0.75rem;">
            ${bars.map(b => `
              <div class="interview-metric-bar">
                <div class="metric-label">${b.label}</div>
                <div class="metric-track"><div class="metric-fill" style="width:${b.val}%;background:${b.grad};"></div></div>
                <div class="metric-value">${b.val}</div>
              </div>
            `).join('')}
          </div>
        </div>`;
    }

    function renderAnalyticsMockup() {
      const datasets = {
        all: {
          heights: [45, 72, 58, 85, 65, 48, 92, 70, 55, 78, 62, 88, 42, 75, 68],
          count: '550+', rating: '4.6 ★', span: '2009–2019'
        },
        fiction: {
          heights: [62, 84, 71, 90, 77, 68, 95, 81, 64, 86, 74, 91],
          count: '240', rating: '4.65 ★', span: 'Fiction'
        },
        nonfiction: {
          heights: [38, 60, 52, 74, 58, 44, 80, 62, 49, 68, 55, 76],
          count: '310', rating: '4.59 ★', span: 'Non-Fiction'
        }
      };
      const cur = datasets[previewState.edaGenre] || datasets.all;
      const colors = ['#34d399','#38bdf8','#818cf8','#34d399','#f59e0b','#38bdf8','#34d399','#818cf8','#f43f5e','#38bdf8','#34d399','#818cf8','#f59e0b','#34d399','#38bdf8'];

      return `
        <div class="analytics-mockup">
          <div style="font-family:var(--font-display);font-size:0.85rem;font-weight:700;color:var(--text-primary);display:flex;align-items:center;gap:0.4rem;">
            📊 Price vs Rating Distribution
            <span style="font-family:var(--font-mono);font-size:0.55rem;color:var(--accent-emerald);margin-left:auto;">STREAMLIT UI</span>
          </div>
          <div class="analytics-filter-bar">
            <button class="analytics-filter-chip ${previewState.edaGenre === 'all' ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setEdaGenre('all')">All Genres</button>
            <button class="analytics-filter-chip ${previewState.edaGenre === 'fiction' ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setEdaGenre('fiction')">Fiction</button>
            <button class="analytics-filter-chip ${previewState.edaGenre === 'nonfiction' ? 'active-filter' : ''}" style="cursor:pointer;" onclick="setEdaGenre('nonfiction')">Non-Fiction</button>
          </div>
          <div class="analytics-chart-bars">
            ${cur.heights.map((h, i) => `<div class="chart-bar-item" style="height:${h}%;background:${colors[i % colors.length]};opacity:0.85;"></div>`).join('')}
          </div>
          <div style="display:flex;gap:0.5rem;">
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.48rem;text-align:center;">
              <div style="font-size:1.0rem;font-weight:800;color:var(--text-primary);">${cur.count}</div>
              <div style="font-size:0.56rem;color:var(--text-muted);font-family:var(--font-mono);">RECORDS</div>
            </div>
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.48rem;text-align:center;">
              <div style="font-size:1.0rem;font-weight:800;color:var(--accent-emerald);">${cur.rating}</div>
              <div style="font-size:0.56rem;color:var(--text-muted);font-family:var(--font-mono);">RATING</div>
            </div>
            <div style="flex:1;background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:8px;padding:0.48rem;text-align:center;">
              <div style="font-size:1.0rem;font-weight:800;color:var(--accent-blue);">${cur.span}</div>
              <div style="font-size:0.56rem;color:var(--text-muted);font-family:var(--font-mono);">SCOPE</div>
            </div>
          </div>
        </div>`;
    }

    // Initialize portal display on page load without scrolling away from Hero
    document.addEventListener('DOMContentLoaded', () => {
      selectPortal(0, false);
    });

    /* --------------------------------------------------------------------------
       5. SKILLS FILTER LOGIC
       -------------------------------------------------------------------------- */
    function filterSkills(cat, btn) {
      document.querySelectorAll('.skills-tab-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cards = document.querySelectorAll('.skill-metric-card');
      cards.forEach(card => {
        const cardCat = card.getAttribute('data-cat');
        if (cat === 'all' || cardCat.includes(cat)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    /* --------------------------------------------------------------------------
       6. COPY EMAIL
       -------------------------------------------------------------------------- */
    function copyEmail() {
      const email = 'keerthana22r@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        const toast = document.getElementById('copy-toast');
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 3200);
      });
    }
