let contactos = [
  { id: 1, nombre: 'Felipe Arias', telefono: '3001234567', correo: 'felipe@correo.com' }
];

function getAll() {
  return contactos;
}

function create({ nombre, telefono, correo }) {
  const nuevoContacto = {
    id: Date.now(),
    nombre: nombre.trim(),
    telefono: telefono ? telefono.trim() : '',
    correo: correo ? correo.trim() : ''
  };
  contactos.push(nuevoContacto);
  return nuevoContacto;
}

function update(id, datos) {
  const contacto = contactos.find((c) => c.id === id);
  if (!contacto) return null;

  if (typeof datos.nombre === 'string' && datos.nombre.trim()) {
    contacto.nombre = datos.nombre.trim();
  }
  if (typeof datos.telefono === 'string') {
    contacto.telefono = datos.telefono.trim();
  }
  if (typeof datos.correo === 'string') {
    contacto.correo = datos.correo.trim();
  }

  return contacto;
}

function remove(id) {
  const indice = contactos.findIndex((c) => c.id === id);
  if (indice === -1) return false;
  contactos.splice(indice, 1);
  return true;
}

module.exports = {
  getAll,
  create,
  update,
  remove
};