// middleware/validators.js - input checking using express-validator
const { body, validationResult } = require('express-validator');
const { CLUBS } = require('../models/Student');

// rules for signup
const signupRules = [
  body('name').trim()
    .notEmpty().withMessage('Name is required').bail()
    .isLength({ min: 3 }).withMessage('Name must be at least 3 characters'),

  body('email').trim()
    .notEmpty().withMessage('Email is required').bail()
    .isEmail().withMessage('Email is not valid').bail()
    .matches(/@university\.edu$/i).withMessage('Email must end with @university.edu'),

  body('studentId').trim()
    .notEmpty().withMessage('Student ID is required').bail()
    .isLength({ min: 6, max: 12 }).withMessage('Student ID must be 6 to 12 characters'),

  body('password')
    .notEmpty().withMessage('Password is required').bail()
    .isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
    .matches(/[A-Z]/).withMessage('Password needs an uppercase letter')
    .matches(/[a-z]/).withMessage('Password needs a lowercase letter')
    .matches(/[0-9]/).withMessage('Password needs a number'),

  body('preferredClub').trim()
    .notEmpty().withMessage('Preferred club is required').bail()
    .isIn(CLUBS).withMessage('Club must be one of: ' + CLUBS.join(', ')),
];

// rules for login
const loginRules = [
  body('email').trim().notEmpty().withMessage('Email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

// runs after the rules: if any rule failed, send 400 and stop
const validate = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array({ onlyFirstError: true }).map((e) => ({
      field: e.path,
      message: e.msg,
    }));
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }
  next();   // no errors, go to controller
};

module.exports = { signupRules, loginRules, validate };
