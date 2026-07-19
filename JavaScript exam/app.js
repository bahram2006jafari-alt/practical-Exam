'use strict';

/*
  JAVASCRIPT PRACTICAL EXAM STARTER FILE
  Rename this file to app.js before starting.
  Complete every TODO using plain JavaScript.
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

// TODO 1: Create reusable selector/helper functions.
// TODO 2: Implement showToast(message).
// TODO 3: Implement the light/dark theme toggle with localStorage.

function initialiseTasks() {
  // TODO: Load tasks from localStorage or starterTasks.
  // TODO: Render task items with template literals.
  // TODO: Add, toggle, delete, search, filter, and clear completed tasks.
  // TODO: Update all four statistics after every change.
}

function initialiseProducts() {
  // TODO: Render starterProducts as cards.
  // TODO: Implement search, category filtering, and sorting.
  // TODO: Implement product details modal.
  // TODO: Implement cart drawer, quantities, removal, totals, and localStorage.
}

function initialiseRegistration() {
  // TODO: Create validation rules for all fields.
  // TODO: Display errors and update valid-field count.
  // TODO: Implement show/hide password and strength indicator.
  // TODO: Update profile preview and biography counter in real time.
  // TODO: Display the success modal only after valid submission.
}

document.addEventListener('DOMContentLoaded', () => {
  // TODO: Call the correct initialisation functions.
});
