// app/routes/auth.routes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Public Routes
router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;