const dom = {
  taskForm: document.getElementById('task-form'),
  taskTitleInput: document.getElementById('todo-title'),
  datePickerInput: document.getElementById('date-picker'),
  taskList: document.getElementById('task-list'),
  taskCount: document.getElementById('task-count'),
  emptyTasks: document.getElementById('empty-tasks'),
  contactForm: document.getElementById('contact-form'),
  contactNameInput: document.getElementById('contact-name'),
  contactPhoneInput: document.getElementById('contact-phone'),
  contactEmailInput: document.getElementById('contact-email'),
  contactList: document.getElementById('contact-list'),
  contactCount: document.getElementById('contact-count'),
  emptyContacts: document.getElementById('empty-contacts'),
  themeToggle: document.getElementById('theme-toggle'),
  tabButtons: document.querySelectorAll('.tab-button'),
  tabPanels: document.querySelectorAll('.tab-panel'),
  pageTitle: document.querySelector('h1')
};

const api = {
  async request(url, options = {}) {
    const config = { ...options };
    if (config.body !== undefined) {
      config.headers = {
        'Content-Type': 'application/json',
        ...(config.headers || {})
      };
      config.body = JSON.stringify(config.body);
    }
    const response = await fetch(url, config);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    if (response.status === 204) {
      return null;
    }
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return response.json();
    }
    return null;
  },
  getTasks() {
    return this.request('/tareas');
  },
  createTask(payload) {
    return this.request('/tareas', { method: 'POST', body: payload });
  },
  updateTask(id, payload) {
    return this.request(`/tareas/${id}`, { method: 'PUT', body: payload });
  },
  deleteTask(id) {
    return this.request(`/tareas/${id}`, { method: 'DELETE' });
  },
  getContacts() {
    return this.request('/contactos');
  },
  createContact(payload) {
    return this.request('/contactos', { method: 'POST', body: payload });
  },
  updateContact(id, payload) {
    return this.request(`/contactos/${id}`, { method: 'PUT', body: payload });
  },
  deleteContact(id) {
    return this.request(`/contactos/${id}`, { method: 'DELETE' });
  }
};

function createElement(tag, className = '', text = '') {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== '') el.textContent = text;
  return el;
}

function applyTheme(isDark) {
  document.body.classList.toggle('dark', isDark);
  if (dom.themeToggle) {
    dom.themeToggle.textContent = isDark ? '☀' : '☾';
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const isDark = savedTheme !== 'light';
  applyTheme(isDark);

  dom.themeToggle?.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark');
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    applyTheme(nextDark);
  });
}

function initTabs() {
  dom.tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      dom.tabButtons.forEach((b) => b.classList.toggle('active', b === btn));
      dom.tabPanels.forEach((p) => p.classList.toggle('active', p.id === `panel-${target}`));
      if (dom.pageTitle) {
        dom.pageTitle.textContent = target === 'tareas' ? 'Mis tareas' : 'Contactos';
      }
    });
  });
}

function buildActionButtons(onEdit, onDelete, editTitle, deleteTitle) {
  const actions = createElement('div', 'task-actions');
  const editBtn = createElement('button', 'icon-button', '✎');
  editBtn.type = 'button';
  editBtn.title = editTitle;
  editBtn.addEventListener('click', onEdit);

  const delBtn = createElement('button', 'icon-button delete', '✕');
  delBtn.type = 'button';
  delBtn.title = deleteTitle;
  delBtn.addEventListener('click', onDelete);

  actions.append(editBtn, delBtn);
  return actions;
}

function createTaskItem(task) {
  const li = createElement('li', `task-item ${task.completada ? 'completed' : ''}`);

  const checkBtn = createElement('button', 'check-button', task.completada ? '✓' : '');
  checkBtn.type = 'button';
  checkBtn.addEventListener('click', async () => {
    try {
      await api.updateTask(task.id, { completada: !task.completada });
      await loadTasks();
    } catch (err) {
      console.error(err);
    }
  });

  const content = createElement('div', 'task-content');
  content.appendChild(createElement('span', 'task-title', task.titulo || ''));

  if (task.fecha) {
    content.appendChild(createElement('span', 'task-date', task.fecha));
  }

  const actions = buildActionButtons(
    async () => {
      const nuevoTitulo = prompt('Editar tarea:', task.titulo);
      if (!nuevoTitulo || !nuevoTitulo.trim()) return;
      try {
        await api.updateTask(task.id, { titulo: nuevoTitulo.trim() });
        await loadTasks();
      } catch (err) {
        console.error(err);
      }
    },
    async () => {
      try {
        await api.deleteTask(task.id);
        await loadTasks();
      } catch (err) {
        console.error(err);
      }
    },
    'Editar',
    'Eliminar'
  );

  li.append(checkBtn, content, actions);
  return li;
}

function renderTasks(tasks) {
  const list = Array.isArray(tasks) ? tasks : [];
  dom.taskList.replaceChildren();

  const pending = list.filter((t) => !t.completada).length;
  dom.taskCount.textContent = `${pending} ${pending === 1 ? 'tarea pendiente' : 'tareas pendientes'}`;
  dom.emptyTasks.classList.toggle('hidden', list.length > 0);

  const fragment = document.createDocumentFragment();
  list.forEach((task) => fragment.appendChild(createTaskItem(task)));
  dom.taskList.appendChild(fragment);
}

async function loadTasks() {
  try {
    const tasks = await api.getTasks();
    renderTasks(tasks);
  } catch (err) {
    console.error(err);
  }
}

function initTaskForm() {
  dom.taskForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = dom.taskTitleInput.value.trim();
    const fecha = dom.datePickerInput.value;
    if (!titulo) return;

    try {
      await api.createTask({ titulo, fecha });
      dom.taskTitleInput.value = '';
      dom.datePickerInput.value = '';
      dom.taskTitleInput.focus();
      await loadTasks();
    } catch (err) {
      console.error(err);
    }
  });
}

function createContactItem(contact) {
  const li = createElement('li', 'task-item');

  const initial = (contact.nombre || '?').trim().charAt(0).toUpperCase() || '?';
  const avatar = createElement('span', 'check-button contact-avatar', initial);

  const content = createElement('div', 'task-content');
  const details = [contact.telefono, contact.correo].filter(Boolean).join(' · ') || 'Sin datos extra';
  content.append(
    createElement('span', 'task-title', contact.nombre || ''),
    createElement('span', 'task-date', details)
  );

  const actions = buildActionButtons(
    async () => {
      const nombre = prompt('Nombre:', contact.nombre || '');
      if (!nombre || !nombre.trim()) return;
      const telefono = prompt('Teléfono:', contact.telefono || '') ?? contact.telefono;
      const correo = prompt('Correo:', contact.correo || '') ?? contact.correo;

      try {
        await api.updateContact(contact.id, { nombre: nombre.trim(), telefono, correo });
        await loadContacts();
      } catch (err) {
        console.error(err);
      }
    },
    async () => {
      try {
        await api.deleteContact(contact.id);
        await loadContacts();
      } catch (err) {
        console.error(err);
      }
    },
    'Editar contacto',
    'Eliminar contacto'
  );

  li.append(avatar, content, actions);
  return li;
}

function renderContacts(contacts) {
  const list = Array.isArray(contacts) ? contacts : [];
  dom.contactList.replaceChildren();

  dom.contactCount.textContent = `${list.length} ${list.length === 1 ? 'contacto' : 'contactos'}`;
  dom.emptyContacts.classList.toggle('hidden', list.length > 0);

  const fragment = document.createDocumentFragment();
  list.forEach((contact) => fragment.appendChild(createContactItem(contact)));
  dom.contactList.appendChild(fragment);
}

async function loadContacts() {
  try {
    const contacts = await api.getContacts();
    renderContacts(contacts);
  } catch (err) {
    console.error(err);
  }
}

function initContactForm() {
  dom.contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = dom.contactNameInput.value.trim();
    const telefono = dom.contactPhoneInput.value.trim();
    const correo = dom.contactEmailInput.value.trim();
    if (!nombre) return;

    try {
      await api.createContact({ nombre, telefono, correo });
      dom.contactNameInput.value = '';
      dom.contactPhoneInput.value = '';
      dom.contactEmailInput.value = '';
      dom.contactNameInput.focus();
      await loadContacts();
    } catch (err) {
      console.error(err);
    }
  });
}

initTheme();
initTabs();
initTaskForm();
initContactForm();
loadTasks();
loadContacts();