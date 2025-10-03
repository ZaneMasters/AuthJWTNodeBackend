const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/auth.controller');

router.post('/register', [
  body('nombre').notEmpty().withMessage('nombre requerido'),
  body('email').isEmail().withMessage('email inválido'),
  body('password').isLength({ min: 6 }).withMessage('mínimo 6 caracteres')
], authController.register);

router.post('/login', authController.login);

module.exports = router;
