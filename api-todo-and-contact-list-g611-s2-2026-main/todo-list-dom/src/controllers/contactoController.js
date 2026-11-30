const contactoModel = require('../models/contactoModel');

function obtenerContactos(req, res) {
  res.json(contactoModel.getAll());
}

function crearContacto(req, res) {
  const { nombre, telefono, correo } = req.body;
  if (!nombre || !nombre.trim()) {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }
  const nuevoContacto = contactoModel.create({ nombre, telefono, correo });
  res.status(201).json(nuevoContacto);
}

function actualizarContacto(req, res) {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const contactoActualizado = contactoModel.update(id, req.body);
  if (!contactoActualizado) {
    return res.status(404).json({ error: 'Contacto no encontrado' });
  }
  res.json(contactoActualizado);
}

function eliminarContacto(req, res) {
  const id = parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const eliminado = contactoModel.remove(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'Contacto no encontrado' });
  }
  res.status(204).send();
}

module.exports = {
  obtenerContactos,
  crearContacto,
  actualizarContacto,
  eliminarContacto
};