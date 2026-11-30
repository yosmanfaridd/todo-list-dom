const path = require('path');
const express = require('express');
const tareaRoutes = require('./routes/tareaRoutes');
const contactoRoutes = require('./routes/contactoRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

app.use('/tareas', tareaRoutes);
app.use('/contactos', contactoRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});