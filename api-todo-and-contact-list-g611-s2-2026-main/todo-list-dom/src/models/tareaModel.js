let tareas = [
  { id: 1, titulo: 'Aprender Express', fecha: '', completada: false },
  { id: 2, titulo: 'Crear una API REST', fecha: '', completada: false },
  { id: 3, titulo: 'Probar la API', fecha: '', completada: false }
];

function getAll() {
  return tareas;
}

function create({ titulo, fecha }) {
  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo.trim(),
    fecha: fecha || '',
    completada: false
  };
  tareas.push(nuevaTarea);
  return nuevaTarea;
}

function update(id, datos) {
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) return null;

  if (typeof datos.titulo === 'string' && datos.titulo.trim()) {
    tarea.titulo = datos.titulo.trim();
  }
  if (typeof datos.fecha === 'string') {
    tarea.fecha = datos.fecha;
  }
  if (typeof datos.completada === 'boolean') {
    tarea.completada = datos.completada;
  }

  return tarea;
}

function remove(id) {
  const indice = tareas.findIndex((t) => t.id === id);
  if (indice === -1) return false;
  tareas.splice(indice, 1);
  return true;
}

module.exports = {
  getAll,
  create,
  update,
  remove
};