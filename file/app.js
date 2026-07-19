'use strict';

/*
  JAVASCRIPT PRACTICAL EXAM — COMPLETED
  All TODOs implemented with plain JavaScript.
*/

const starterTasks = [
  { id: 1, title: 'Review DOM event listeners', priority: 'high', category: 'Study', completed: false },
  { id: 2, title: 'Prepare product filtering exercise', priority: 'medium', category: 'Project', completed: true },
  { id: 3, title: 'Read about localStorage', priority: 'low', category: 'Study', completed: false },
  { id: 4, title: 'Meet project team at 2:00 PM', priority: 'medium', category: 'Meeting', completed: false }
];

const starterProducts = [
  { id: 1, name: 'JavaScript Essentials', category: 'Development', price: 24, icon: 'JS', a: '#1d4ed8', b: '#0f766e', description: 'A practical guide to variables, functions, arrays, events, and DOM manipulation.' },
  { id: 2, name: 'UI Component Kit', category: 'Design', price: 18, icon: 'UI', a: '#7c3aed', b: '#db2777', description: 'Reusable interface cards, buttons, forms, alerts, and dashboard components.' },
  { id: 3, name: 'Focus Planner Pro', category: 'Productivity', price: 12, icon: '✓', a: '#ea580c', b: '#f59e0b', description: 'A planning toolkit for weekly goals, time blocks, and assignment deadlines.' },
  { id: 4, name: 'Advanced DOM Projects', category: 'Development', price: 32, icon: '</>', a: '#0f766e', b: '#16a34a', description: 'Build modals, tabs, filters, carts, validation, and interactive dashboards.' },
  { id: 5, name: 'Design System Starter', category: 'Design', price: 28, icon: 'DS', a: '#be123c', b: '#7c3aed', description: 'Typography, spacing, color tokens, responsive layouts, and component rules.' },
  { id: 6, name: 'Study Sprint Board', category: 'Productivity', price: 15, icon: '⚡', a: '#0369a1', b: '#1d4ed8', description: 'Organize study sprints and track progress through simple visual boards.' }
];

/* ---------------------------------------------------------
   TODO 1: Reusable selector / helper functions
--------------------------------------------------------- */
const qs = (selector, scope = document) => scope.querySelector(selector);
const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.warn(`Could not read "${key}" from localStorage`, err);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Could not write "${key}" to localStorage`, err);
  }
}

/* ---------------------------------------------------------
   TODO 2: Toast notifications
--------------------------------------------------------- */
let toastTimer = null;
function showToast(message) {
  const toast = qs('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* ---------------------------------------------------------
   TODO 3: Light / dark theme toggle with localStorage
--------------------------------------------------------- */
function initialiseTheme() {
  const toggleBtn = qs('.theme-toggle');
  const savedTheme = localStorage.getItem('codelab-theme') || 'light';

  applyTheme(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.body.classList.contains('dark');
      const nextTheme = isDark ? 'light' : 'dark';
      applyTheme(nextTheme);
      localStorage.setItem('codelab-theme', nextTheme);
    });
  }
}

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  const toggleBtn = qs('.theme-toggle');
  if (toggleBtn) toggleBtn.textContent = theme === 'dark' ? '☀' : '◐';
}

/* ===========================================================
   PAGE 1 — INTERACTIVE TASK MANAGER
=========================================================== */
function initialiseTasks() {
  const taskList = qs('#taskList');
  const taskForm = qs('#taskForm');
  const taskTitleInput = qs('#taskTitle');
  const taskPriorityInput = qs('#taskPriority');
  const taskCategoryInput = qs('#taskCategory');
  const taskSearchInput = qs('#taskSearch');
  const statusFilterInput = qs('#statusFilter');
  const clearCompletedBtn = qs('#clearCompleted');

  if (!taskList || !taskForm) return; // Not on this page

  let tasks = readStorage('codelab-tasks', starterTasks);
  let searchTerm = '';
  let statusFilter = 'all';

  function saveTasks() {
    writeStorage('codelab-tasks', tasks);
  }

  function getVisibleTasks() {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm) ||
        task.category.toLowerCase().includes(searchTerm);
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'pending' && !task.completed);
      return matchesSearch && matchesStatus;
    });
  }

  function renderTasks() {
    const visibleTasks = getVisibleTasks();

    if (visibleTasks.length === 0) {
      taskList.innerHTML = `<li class="empty-state">No tasks match your search or filter.</li>`;
    } else {
      taskList.innerHTML = visibleTasks
        .map((task) => `
          <li class="task-item ${task.completed ? 'done' : ''}" data-id="${task.id}">
            <button class="check-btn" data-action="toggle" aria-label="Toggle task completion">✓</button>
            <div>
              <div class="task-title">${escapeHtml(task.title)}</div>
              <div class="task-meta">
                <span class="badge ${task.priority}">${escapeHtml(task.priority)}</span>
                <span class="badge">${escapeHtml(task.category)}</span>
              </div>
            </div>
            <div class="task-actions">
              <button class="btn btn-danger btn-small" data-action="delete">Delete</button>
            </div>
          </li>
        `)
        .join('');
    }

    updateStats();
  }

  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const rate = total === 0 ? 0 : Math.round((completed / total) * 100);

    qs('#totalCount').textContent = total;
    qs('#completedCount').textContent = completed;
    qs('#pendingCount').textContent = pending;
    qs('#completionRate').textContent = `${rate}%`;
  }

  // Add task
  taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = taskTitleInput.value.trim();
    if (!title) {
      showToast('Please enter a task title.');
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      priority: taskPriorityInput.value,
      category: taskCategoryInput.value,
      completed: false
    };

    tasks.unshift(newTask);
    saveTasks();
    renderTasks();
    taskForm.reset();
    taskTitleInput.focus();
    showToast('Task added.');
  });

  // Toggle / delete (event delegation)
  taskList.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;

    const taskItem = event.target.closest('.task-item');
    const taskId = Number(taskItem.dataset.id);
    const action = actionBtn.dataset.action;

    if (action === 'toggle') {
      tasks = tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      saveTasks();
      renderTasks();
    }

    if (action === 'delete') {
      tasks = tasks.filter((task) => task.id !== taskId);
      saveTasks();
      renderTasks();
      showToast('Task deleted.');
    }
  });

  // Search
  taskSearchInput.addEventListener('input', (event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderTasks();
  });

  // Status filter
  statusFilterInput.addEventListener('change', (event) => {
    statusFilter = event.target.value;
    renderTasks();
  });

  // Clear completed
  clearCompletedBtn.addEventListener('click', () => {
    const hadCompleted = tasks.some((task) => task.completed);
    if (!hadCompleted) {
      showToast('No completed tasks to clear.');
      return;
    }
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
    showToast('Completed tasks cleared.');
  });

  renderTasks();
}

/* ===========================================================
   PAGE 2 — DYNAMIC PRODUCT EXPLORER
=========================================================== */
function initialiseProducts() {
  const productGrid = qs('#productGrid');
  if (!productGrid) return; // Not on this page

  const productSearchInput = qs('#productSearch');
  const categoryFilterInput = qs('#categoryFilter');
  const sortProductsInput = qs('#sortProducts');
  const visibleCountLabel = qs('#visibleCount');

  const overlay = qs('#overlay');
  const productModal = qs('#productModal');
  const modalBody = qs('#modalBody');
  const closeModalBtn = qs('#closeModal');

  const cartDrawer = qs('#cartDrawer');
  const openCartBtn = qs('#openCart');
  const closeCartBtn = qs('#closeCart');
  const cartItemsEl = qs('#cartItems');
  const cartTotalEl = qs('#cartTotal');
  const cartCountEl = qs('#cartCount');
  const checkoutBtn = qs('#checkoutBtn');

  let searchTerm = '';
  let category = 'all';
  let sortOrder = 'default';
  let cart = readStorage('codelab-cart', []);

  function saveCart() {
    writeStorage('codelab-cart', cart);
  }

  function getVisibleProducts() {
    let list = starterProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm);
      const matchesCategory = category === 'all' || product.category === category;
      return matchesSearch && matchesCategory;
    });

    if (sortOrder === 'price-low') list = list.slice().sort((a, b) => a.price - b.price);
    if (sortOrder === 'price-high') list = list.slice().sort((a, b) => b.price - a.price);
    if (sortOrder === 'name') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }

  function renderProducts() {
    const visibleProducts = getVisibleProducts();

    visibleCountLabel.textContent = `${visibleProducts.length} item${visibleProducts.length === 1 ? '' : 's'}`;

    if (visibleProducts.length === 0) {
      productGrid.innerHTML = `<div class="empty-state">No products match your search or filter.</div>`;
      return;
    }

    productGrid.innerHTML = visibleProducts
      .map((product) => `
        <article class="panel product-card" data-id="${product.id}">
          <div class="product-art" style="background: linear-gradient(135deg, ${product.a}, ${product.b});">
            <span class="product-icon">${escapeHtml(product.icon)}</span>
            <small>${escapeHtml(product.category)}</small>
          </div>
          <div class="product-content">
            <h3>${escapeHtml(product.name)}</h3>
            <p>${escapeHtml(product.description)}</p>
            <div class="product-bottom">
              <div class="price"><strong>$${product.price}</strong> <span>USD</span></div>
              <div class="product-buttons">
                <button class="btn btn-small" data-action="view">Details</button>
                <button class="btn btn-primary btn-small" data-action="add">Add</button>
              </div>
            </div>
          </div>
        </article>
      `)
      .join('');
  }

  function findProduct(id) {
    return starterProducts.find((p) => p.id === id);
  }

  // Search / filter / sort
  productSearchInput.addEventListener('input', (event) => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderProducts();
  });
  categoryFilterInput.addEventListener('change', (event) => {
    category = event.target.value;
    renderProducts();
  });
  sortProductsInput.addEventListener('change', (event) => {
    sortOrder = event.target.value;
    renderProducts();
  });

  // Card clicks: view details / add to cart
  productGrid.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    const card = event.target.closest('.product-card');
    const productId = Number(card.dataset.id);
    const product = findProduct(productId);

    if (actionBtn.dataset.action === 'view') openProductModal(product);
    if (actionBtn.dataset.action === 'add') addToCart(productId);
  });

  // ---- Product modal ----
  function openProductModal(product) {
    modalBody.innerHTML = `
      <div class="modal-product">
        <div class="modal-art" style="background: linear-gradient(135deg, ${product.a}, ${product.b});">${escapeHtml(product.icon)}</div>
        <div>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="helper">${escapeHtml(product.category)}</p>
          <p>${escapeHtml(product.description)}</p>
          <div class="product-bottom">
            <div class="price"><strong>$${product.price}</strong> <span>USD</span></div>
            <button class="btn btn-primary btn-small" data-action="add-from-modal" data-id="${product.id}">Add to cart</button>
          </div>
        </div>
      </div>
    `;
    openOverlayPanel(productModal);
  }

  modalBody.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-action="add-from-modal"]');
    if (!btn) return;
    addToCart(Number(btn.dataset.id));
  });

  closeModalBtn.addEventListener('click', () => closeOverlayPanel(productModal));

  // ---- Cart drawer open/close ----
  function openOverlayPanel(panel) {
    overlay.classList.add('show');
    panel.classList.add('show');
  }
  function closeOverlayPanel(panel) {
    overlay.classList.remove('show');
    panel.classList.remove('show');
  }

  openCartBtn.addEventListener('click', () => openOverlayPanel(cartDrawer));
  closeCartBtn.addEventListener('click', () => closeOverlayPanel(cartDrawer));
  overlay.addEventListener('click', () => {
    closeOverlayPanel(cartDrawer);
    closeOverlayPanel(productModal);
  });

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty.');
      return;
    }
    cart = [];
    saveCart();
    renderCart();
    closeOverlayPanel(cartDrawer);
    showToast('Checkout complete. Thank you!');
  });

  // ---- Cart logic ----
  function addToCart(productId) {
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast('Added to cart.');
  }

  function changeQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter((i) => i.id !== productId);
    saveCart();
    renderCart();
  }

  function renderCart() {
    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<div class="empty-state">Your cart is empty.</div>`;
    } else {
      cartItemsEl.innerHTML = cart
        .map((item) => {
          const product = findProduct(item.id);
          if (!product) return '';
          return `
            <div class="cart-item" data-id="${product.id}">
              <div>
                <strong>${escapeHtml(product.name)}</strong>
                <small>$${product.price} each</small>
                <div class="qty">
                  <button data-action="decrease" aria-label="Decrease quantity">−</button>
                  <span>${item.qty}</span>
                  <button data-action="increase" aria-label="Increase quantity">+</button>
                </div>
              </div>
              <div>
                <strong>$${product.price * item.qty}</strong>
                <div><button class="btn btn-danger btn-small" data-action="remove">Remove</button></div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => {
      const product = findProduct(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);

    cartCountEl.textContent = totalQty;
    cartTotalEl.textContent = `$${totalPrice}`;
  }

  cartItemsEl.addEventListener('click', (event) => {
    const actionBtn = event.target.closest('[data-action]');
    if (!actionBtn) return;
    const itemEl = event.target.closest('.cart-item');
    const productId = Number(itemEl.dataset.id);

    if (actionBtn.dataset.action === 'increase') changeQty(productId, 1);
    if (actionBtn.dataset.action === 'decrease') changeQty(productId, -1);
    if (actionBtn.dataset.action === 'remove') removeFromCart(productId);
  });

  renderProducts();
  renderCart();
}

/* ===========================================================
   PAGE 3 — SMART REGISTRATION FORM
=========================================================== */
function initialiseRegistration() {
  const form = qs('#registrationForm');
  if (!form) return; // Not on this page

  const fullNameInput = qs('#fullName');
  const emailInput = qs('#email');
  const passwordInput = qs('#password');
  const togglePasswordBtn = qs('#togglePassword');
  const strengthBar = qs('#strengthBar');
  const strengthText = qs('#strengthText');
  const roleInput = qs('#role');
  const bioInput = qs('#bio');
  const bioCountEl = qs('#bioCount');
  const termsInput = qs('#terms');

  const formStatusEl = qs('#formStatus');
  const validFieldCountEl = qs('#validFieldCount');

  const previewAvatar = qs('#previewAvatar');
  const previewName = qs('#previewName');
  const previewRole = qs('#previewRole');
  const previewEmail = qs('#previewEmail');
  const previewBio = qs('#previewBio');

  const overlay = qs('#overlay');
  const successModal = qs('#successModal');
  const closeSuccessBtn = qs('#closeSuccess');

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validators = {
    fullName: (value) => {
      if (!value.trim()) return 'Full name is required.';
      if (value.trim().length < 3) return 'Name must be at least 3 characters.';
      return '';
    },
    email: (value) => {
      if (!value.trim()) return 'Email is required.';
      if (!emailPattern.test(value.trim())) return 'Enter a valid email address.';
      return '';
    },
    password: (value) => {
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Password must be at least 8 characters.';
      if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) return 'Password must contain letters and numbers.';
      return '';
    },
    role: (value) => (!value ? 'Please select a role.' : ''),
    bio: (value) => {
      const len = value.trim().length;
      if (len === 0) return 'Biography is required.';
      if (len < 20) return 'Biography must be at least 20 characters.';
      if (len > 120) return 'Biography must be under 120 characters.';
      return '';
    },
    terms: (checked) => (!checked ? 'You must confirm your information is correct.' : '')
  };

  function getFieldWrapper(name) {
    return qs(`[data-field="${name}"]`);
  }

  function setFieldError(name, message) {
    const wrapper = getFieldWrapper(name);
    if (!wrapper) return;
    const errorEl = qs('.error-text', wrapper);
    wrapper.classList.toggle('invalid', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  function validateField(name, value) {
    const message = validators[name](value);
    setFieldError(name, message);
    return !message;
  }

  function updateFormStatus() {
    const results = {
      fullName: !validators.fullName(fullNameInput.value),
      email: !validators.email(emailInput.value),
      password: !validators.password(passwordInput.value),
      role: !validators.role(roleInput.value),
      bio: !validators.bio(bioInput.value)
    };
    const validCount = Object.values(results).filter(Boolean).length;
    const total = Object.keys(results).length;

    validFieldCountEl.textContent = `${validCount} of ${total} fields valid`;

    const allValid = validCount === total && termsInput.checked;
    formStatusEl.textContent = allValid ? 'Ready to submit' : 'Incomplete';
    return allValid;
  }

  // ---- Live validation listeners ----
  fullNameInput.addEventListener('input', () => {
    validateField('fullName', fullNameInput.value);
    updatePreview();
    updateFormStatus();
  });

  emailInput.addEventListener('input', () => {
    validateField('email', emailInput.value);
    updatePreview();
    updateFormStatus();
  });

  passwordInput.addEventListener('input', () => {
    validateField('password', passwordInput.value);
    updatePasswordStrength();
    updateFormStatus();
  });

  roleInput.addEventListener('change', () => {
    validateField('role', roleInput.value);
    updatePreview();
    updateFormStatus();
  });

  bioInput.addEventListener('input', () => {
    validateField('bio', bioInput.value);
    bioCountEl.textContent = bioInput.value.length;
    updatePreview();
    updateFormStatus();
  });

  termsInput.addEventListener('change', () => {
    setFieldError('terms', validators.terms(termsInput.checked));
    updateFormStatus();
  });

  // ---- Show / hide password ----
  togglePasswordBtn.addEventListener('click', () => {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordBtn.textContent = isHidden ? 'Hide' : 'Show';
  });

  // ---- Password strength ----
  function updatePasswordStrength() {
    const value = passwordInput.value;
    let score = 0;
    if (value.length >= 8) score += 1;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
    if (/[0-9]/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;

    const levels = [
      { label: 'none', width: '0%', color: 'var(--danger)' },
      { label: 'weak', width: '25%', color: '#dc2626' },
      { label: 'fair', width: '50%', color: '#f59e0b' },
      { label: 'good', width: '75%', color: '#0ea5e9' },
      { label: 'strong', width: '100%', color: '#16a34a' }
    ];

    const level = value.length === 0 ? levels[0] : levels[score] || levels[1];
    strengthBar.style.width = level.width;
    strengthBar.style.background = level.color;
    strengthText.textContent = `Password strength: ${level.label}`;
  }

  // ---- Live profile preview ----
  function getInitials(name) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'ST';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function updatePreview() {
    const name = fullNameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleInput.value;
    const bio = bioInput.value.trim();

    previewName.textContent = name || 'Student Name';
    previewAvatar.textContent = getInitials(name);
    previewRole.textContent = role || 'Selected role';
    previewEmail.textContent = email || 'student@example.com';
    previewBio.textContent = bio || 'Your biography will appear here while you type.';
  }

  // ---- Submit ----
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameValid = validateField('fullName', fullNameInput.value);
    const emailValid = validateField('email', emailInput.value);
    const passwordValid = validateField('password', passwordInput.value);
    const roleValid = validateField('role', roleInput.value);
    const bioValid = validateField('bio', bioInput.value);
    const termsMessage = validators.terms(termsInput.checked);
    setFieldError('terms', termsMessage);

    const allValid = nameValid && emailValid && passwordValid && roleValid && bioValid && !termsMessage;
    updateFormStatus();

    if (allValid) {
      overlay.classList.add('show');
      successModal.classList.add('show');
    } else {
      showToast('Please fix the highlighted fields.');
    }
  });

  closeSuccessBtn.addEventListener('click', () => {
    overlay.classList.remove('show');
    successModal.classList.remove('show');
  });

  overlay.addEventListener('click', () => {
    overlay.classList.remove('show');
    successModal.classList.remove('show');
  });

  bioCountEl.textContent = bioInput.value.length;
  updateFormStatus();
}

/* ---------------------------------------------------------
   Initialisation
--------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initialiseTheme();
  initialiseTasks();
  initialiseProducts();
  initialiseRegistration();
});
