// routes/studentRoutes.js - connects URL + method to the right functions
const express = require('express');
const { signup, login, getProfile } = require('../controllers/studentController');
const { signupRules, loginRules, validate } = require('../middleware/validators');
const auth = require('../middleware/auth');

const router = express.Router();

// order matters: rules -> validate -> controller
router.post('/signup', signupRules, validate, signup);
router.post('/login', loginRules, validate, login);
router.get('/profile', auth, getProfile);   // auth checks token first

module.exports = router;
