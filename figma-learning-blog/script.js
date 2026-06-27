// Daily Figma Journal Blog Data
const blogPosts = [
  {
    id: 1,
    day: "Day 1",
    title: "Mastering Figma Navigation & Canvas Fundamentals",
    category: "basics",
    categoryLabel: "Basics",
    date: "June 27, 2026",
    readTime: "15 min read",
    image: "assets/auto_layout_preview.png",
    summary: "Starting my Figma journey with the core fundamentals. Navigating the canvas, understanding vector networks, and mastering basic keyboard shortcuts to build speed.",
    content: `
      <p>Today was the first step in my Figma journey. Instead of jumping straight into designing interfaces, I focused on understanding the fundamentals. I explored the Figma workspace, learned how to navigate the infinite canvas efficiently, became familiar with the toolbar and essential keyboard shortcuts, and understood concepts like Vector Networks, Move vs. Scale, and Selection vs. Vector Selection modes. Building these basics will help me design faster and more efficiently in the coming days.</p>

<div class="pro-tip">
    <div class="pro-tip-title">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
        Pro Tip: Zooming Efficiency
    </div>

    Instead of using the scroll wheel manually, press
    <kbd class="keyboard-shortcut">Shift</kbd> +
    <kbd class="keyboard-shortcut">1</kbd> to fit all designs on screen,
    or
    <kbd class="keyboard-shortcut">Shift</kbd> +
    <kbd class="keyboard-shortcut">2</kbd> to zoom directly into your selected frame.
</div>

<p>
I also learned about <strong>Vector Networks</strong>. Unlike traditional vector tools where paths must be closed loops, Figma allows you to connect multiple vector lines at a single point. This provides greater flexibility while creating icons, illustrations, and custom shapes.
</p>

<h3>Exploring the Figma Workspace</h3>

<p>
Before starting any design, I explored the overall Figma interface. Understanding where each tool is located makes the workflow much faster and more comfortable.
</p>

<h4>🛠️ Figma Toolbar</h4>

<p>
The toolbar is positioned at the top of the workspace and contains the most frequently used tools for creating and editing designs.
</p>

<ul>
    <li><strong>Move Tool (V)</strong> – Select, move and resize objects.</li>
    <li><strong>Frame Tool (F)</strong> – Create artboards and layouts.</li>
    <li><strong>Shape Tools</strong> – Rectangle, Ellipse, Line, Arrow, Polygon and Star.</li>
    <li><strong>Pen Tool</strong> – Draw custom vector paths.</li>
    <li><strong>Text Tool (T)</strong> – Add and edit text.</li>
    <li><strong>Comment Tool</strong> – Collaborate by leaving comments on the design.</li>
</ul>

<h4>🎨 Understanding the Figma Canvas</h4>

<p>
One of the most interesting things I learned was that Figma provides an <strong>infinite canvas</strong>. Unlike traditional design software that limits you to a fixed page, Figma allows you to create multiple frames, experiments, and layouts within a single workspace.
</p>

<p>
Frames help organize screens, while the canvas gives complete freedom to arrange design ideas without worrying about running out of space.
</p>

<h4>🖱️ Move Tool: Move vs Scale</h4>

<p>
The Move Tool has two different modes, and understanding the difference is important.
</p>

<p>
<strong>Move Mode:</strong> This mode allows you to move objects and resize them manually. When dragging one edge or one corner, only that specific side changes, giving precise control over the object's dimensions.
</p>

<p>
<strong>Scale Mode:</strong> Scale Mode resizes the entire object proportionally. Dragging a single corner scales every side together while preserving the object's proportions. It can also scale strokes, effects, and text depending on the selected settings.
</p>

<div class="pro-tip">
    <div class="pro-tip-title">
        💡 Quick Tip
    </div>

    Use <strong>Move Mode</strong> for manual adjustments and <strong>Scale Mode</strong> when you want the entire design to grow or shrink proportionally.
</div>

<h4>✏️ Selection Mode vs Vector Selection Mode</h4>

<p>
Another important concept I learned was the difference between these two editing modes.
</p>

<p>
<strong>Selection Mode:</strong> Used for selecting the complete object. You can move, rotate, resize, duplicate, or arrange entire layers without modifying their internal structure.
</p>

<p>
<strong>Vector Selection Mode:</strong> Used for editing vector graphics. Instead of selecting the whole object, it allows editing individual anchor points, handles, and vector paths to create precise custom shapes.
</p>

<div class="pro-tip">
    <div class="pro-tip-title">
        🎯 Easy Way to Remember
    </div>

    <strong>Selection Mode</strong> edits the whole object, while
    <strong>Vector Selection Mode</strong> edits the points that make up the object.
</div>

<div class="takeaway-list">
    <h4>Key Takeaways for Day 1</h4>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Use <kbd class="keyboard-shortcut">Spacebar</kbd> + Drag to pan across the canvas.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Hold <kbd class="keyboard-shortcut">Alt</kbd> to measure spacing between elements.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Learn the toolbar before starting a design to improve workflow.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Figma provides an infinite canvas for organizing multiple designs in one file.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Move Mode allows manual resizing, while Scale Mode resizes the entire object proportionally.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Selection Mode edits complete objects, whereas Vector Selection Mode edits individual anchor points.</span>
    </div>

    <div class="takeaway-item">
        <input type="checkbox" checked disabled class="takeaway-checkbox">
        <span>Vector Networks provide greater flexibility than traditional vector paths.</span>
    </div>
</div>
    `
  }
];

// Document Elements
const cardsGrid = document.getElementById('cardsGrid');
const filterTabs = document.getElementById('filterTabs');
const searchInput = document.getElementById('searchInput');
const themeToggle = document.getElementById('themeToggle');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawer = document.getElementById('drawer');
const closeBtn = document.getElementById('closeBtn');
const scrollProgress = document.getElementById('scrollProgress');

// State Variables
let currentFilter = 'all';
let searchQuery = '';

// Initialize Web App
document.addEventListener('DOMContentLoaded', () => {
  setupTheme();
  renderCards();
  setupEventListeners();
  updateProgressStats();
});

// Theme Setup & Toggling (LocalStorage Persistance)
function setupTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// Render Cards with Filter and Search Logic
function renderCards() {
  cardsGrid.innerHTML = '';
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesFilter = currentFilter === 'all' || post.category === currentFilter;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  if (filteredPosts.length === 0) {
    cardsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 48px; color: var(--text-secondary);">
        <p style="font-size: 18px; font-weight: 500;">No entry found matching your request.</p>
        <p style="font-size: 14px; margin-top: 8px;">Try searching something else or selecting a different tab.</p>
      </div>
    `;
    return;
  }

  filteredPosts.forEach(post => {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('id', `card-${post.id}`);
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${post.image}" alt="${post.title}" class="card-img" onerror="this.src='https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=600&q=80'">
        <div class="card-badge">${post.day}</div>
      </div>
      <div class="card-content">
        <div class="card-meta">
          <span class="card-tag tag-${post.category}">${post.categoryLabel}</span>
          <span>•</span>
          <span>${post.date}</span>
        </div>
        <h3 class="card-title">${post.title}</h3>
        <p class="card-desc">${post.summary}</p>
        <div class="card-footer">
          <span>${post.readTime}</span>
          <span class="read-more-btn">
            Read Journal 
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openDrawer(post));
    cardsGrid.appendChild(card);
  });
}

// Setup Event Listeners (Tabs, Search, Closing Drawer)
function setupEventListeners() {
  // Filter tabs click
  filterTabs.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-tab')) {
      document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
      e.target.classList.add('active');
      currentFilter = e.target.getAttribute('data-filter');
      renderCards();
    }
  });

  // Search typing
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCards();
  });

  // Close drawer
  closeBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  // Close drawer on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  // Scroll Progress logic
  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
  });
}

// Open Details Drawer
function openDrawer(post) {
  document.getElementById('drawerDay').textContent = post.day;
  document.getElementById('drawerDate').textContent = post.date;
  document.getElementById('drawerReadTime').textContent = post.readTime;
  document.getElementById('drawerImg').src = post.image;
  document.getElementById('drawerImg').alt = post.title;
  document.getElementById('drawerTitle').textContent = post.title;
  document.getElementById('drawerContent').innerHTML = post.content;

  drawerBackdrop.classList.add('open');
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden'; // Prevent scrolling under drawer
}

// Close Details Drawer
function closeDrawer() {
  drawerBackdrop.classList.remove('open');
  drawer.classList.remove('open');
  document.body.style.overflow = ''; // Restore scrolling
}

// Update Tracker Stats based on posts list
function updateProgressStats() {
  const totalDays = blogPosts.length;
  document.getElementById('statDays').textContent = totalDays;
  document.getElementById('statGoal').textContent = '30';
  document.getElementById('statPercentage').textContent = Math.round((totalDays / 30) * 100) + '%';
}
