const tareaModel = require('../models/tareaModel');

function obtenerTareas(req, res) {
  res.json(tareaModel.getAll());
}

function crearTarea(req, res) {
  const { titulo, fecha } = req.body;
  if (!titulo || !titulo.trim()) {
    return res.status(400).json({ error: 'El título es obligatorio' });
  }
  const nuevaTarea = tareaModel.create({ titulo, fecha });
  res.status(201).json(nuevaTarea);
}

function actualizarTarea(req, res) {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const tareaActualizada = tareaModel.update(id, req.body);
  if (!tareaActualizada) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.json(tareaActualizada);
}

function eliminarTarea(req, res) {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const eliminada = tareaModel.remove(id);
  if (!eliminada) {
    return res.status(404).json({ error: 'Tarea no encontrada' });
  }
  res.status(204).send();
}

module.exports = {
  obtenerTareas,
  crearTarea,
  actualizarTarea,
  eliminarTarea
};