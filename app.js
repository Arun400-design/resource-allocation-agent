const navItems = document.querySelectorAll('[data-view], [data-view-shortcut]');
const views = document.querySelectorAll('.view');
const title = document.getElementById('view-title');
const sidebar = document.querySelector('.sidebar');
const menuToggle = document.querySelector('.menu-toggle');
const lastUpdate = document.getElementById('last-update');
const dropzone = document.getElementById('dropzone');
const conflictCount = document.getElementById('conflict-count');
const eventStream = document.getElementById('event-stream');
const applyRecommendation = document.getElementById('apply-recommendation');

const viewLabels = {
  dashboard: 'Dashboard',
  workorders: 'Work Orders',
  allocation: 'Allocation Board',
  operators: 'Operators',
  machines: 'Machines',
  materials: 'Materials',
  monitoring: 'Monitoring',
  kpis: 'KPI Dashboard',
  alerts: 'Alerts',
  admin: 'Admin'
};

function showView(viewId) {
  if (!viewId) return;

  views.forEach((view) => {
    view.classList.toggle('active', view.id === viewId);
  });

  document.querySelectorAll('.nav-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.view === viewId);
  });

  title.textContent = viewLabels[viewId] || 'Shop Floor Allocation';
  sidebar.classList.remove('open');
}

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    showView(item.dataset.view || item.dataset.viewShortcut);
  });
});

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    sidebar.classList.remove('open');
  }
});

let draggedCard = null;

document.querySelectorAll('.draggable').forEach((card) => {
  card.addEventListener('dragstart', (event) => {
    draggedCard = card;
    card.classList.add('dragging');
    event.dataTransfer.setData('text/plain', card.dataset.card || card.textContent.trim());
  });

  card.addEventListener('dragend', () => {
    card.classList.remove('dragging');
  });
});

if (dropzone) {
  dropzone.addEventListener('dragover', (event) => {
    event.preventDefault();
    dropzone.classList.add('drag-over');
  });

  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('drag-over');
  });

  dropzone.addEventListener('drop', (event) => {
    event.preventDefault();
    dropzone.classList.remove('drag-over');

    if (!draggedCard) return;

    addAllocation(draggedCard.dataset.card, draggedCard.dataset.type, 'Added by drag and drop');
    addEvent(`${draggedCard.dataset.type} ${draggedCard.dataset.card} added to allocation board.`);
    updateConflictBadge('2 conflicts remaining');
  });
}

function addAllocation(name, type, note) {
  const card = document.createElement('div');
  card.className = 'allocation-card demo-added';
  card.innerHTML = `<strong>${name}</strong><span>${type} assigned to current allocation bundle</span><span class="badge progress">${note}</span>`;
  dropzone.appendChild(card);
}

function updateConflictBadge(message) {
  conflictCount.textContent = message;
  conflictCount.className = message.startsWith('0') ? 'badge good' : 'badge warning';
}

function addEvent(message) {
  if (!eventStream) return;

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const row = document.createElement('p');
  row.innerHTML = `<span>${time}</span> ${message}`;
  eventStream.prepend(row);
}

applyRecommendation.addEventListener('click', () => {
  const existing = dropzone.querySelector('[data-recommended="true"]');
  if (existing) {
    updateConflictBadge('0 conflicts detected');
    addEvent('Recommended bundle already applied.');
    return;
  }

  const bundle = document.createElement('div');
  bundle.className = 'allocation-card';
  bundle.dataset.recommended = 'true';
  bundle.innerHTML = '<strong>WO-1057 recommended bundle</strong><span>Ana Rios - CNC-07 - MAT-118 Alloy Blank</span><span class="badge good">AI fit 94%</span>';
  dropzone.appendChild(bundle);
  updateConflictBadge('0 conflicts detected');
  addEvent('AI recommendation applied for WO-1057 with audit trail pending.');
});

setInterval(() => {
  const now = new Date();
  lastUpdate.textContent = `Live ${now.toLocaleTimeString()}`;
}, 1000);

setInterval(() => {
  const messages = [
    'Machine M-19 remains idle and available for reassignment.',
    'WO-1052 material shortage still open with coordinator.',
    'Operator workload balance recalculated for Shift A.',
    'ERP work order sync completed successfully.'
  ];
  const index = Math.floor(Math.random() * messages.length);
  addEvent(messages[index]);
}, 15000);
