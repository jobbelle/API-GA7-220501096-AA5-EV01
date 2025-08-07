const express = require('express');
const cors = require('cors'); 
const path = require('path');
const app = express();
const authRoutes = require('./routes/auth');

app.use(cors());
app.use(express.json());

// 👉 Esta línea le dice a Express que sirva los archivos estáticos desde 'Client'
app.use(express.static(path.join(__dirname, '../Client')));

// Rutas para la API
app.use('/api', authRoutes);

// Ruta raíz (opcional)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../Client/index.html'));
});

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});
