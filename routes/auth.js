// server/routes/auth.js

const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Ruta al archivo donde guardaremos los usuarios
const usersPath = path.join(__dirname, '..', 'users.json');

// Función para leer usuarios del archivo
function readUsers() {
  if (!fs.existsSync(usersPath)) return [];
  const data = fs.readFileSync(usersPath, 'utf8');
  return JSON.parse(data);
}

// Función para guardar usuarios
function writeUsers(users) {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
}

// Endpoint: Registro de usuario
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Usuario y contraseña son obligatorios.' });
  }

  const users = readUsers();
  const exists = users.find(user => user.username === username);

  if (exists) {
    return res.status(409).json({ message: 'El usuario ya existe.' });
  }

  users.push({ username, password });
  writeUsers(users);

  res.status(201).json({ message: 'Usuario registrado exitosamente.' });
});

// Endpoint: Login de usuario
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Faltan datos.' });
  }

  const users = readUsers();
  const found = users.find(user => user.username === username && user.password === password);

  if (found) {
    res.json({ message: 'Autenticación satisfactoria.' });
  } else {
    res.status(401).json({ message: 'Credenciales incorrectas.' });
  }
});

module.exports = router;
