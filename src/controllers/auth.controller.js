const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const userService = require('../services/user.service');
require('dotenv').config();

const register = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { nombre, email, password } = req.body;
    const existing = await userService.findByEmail(email);
    if (existing) return res.status(400).json({ message: 'Email ya registrado' });

    const user = await userService.createUser({ nombre, email, password });
    const payload = { userId: user.id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

    res.status(201).json({ user: { id: user.id, nombre: user.nombre, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userService.findByEmail(email);
    if (!user) return res.status(400).json({ message: 'Credenciales inválidas' });

    const valid = await userService.validatePassword(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Credenciales inválidas' });

    const payload = { userId: user.id };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

    res.json({ user: { id: user.id, nombre: user.nombre, email: user.email }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

module.exports = { register, login };
