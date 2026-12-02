// controllers/studentController.js - the actual work of each API
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

// POST /api/students/signup
const signup = async (req, res, next) => {
  try {
    const { name, email, studentId, password, preferredClub } = req.body;
    const emailLower = email.toLowerCase();

    // duplicate checks -> 409
    if (await Student.findOne({ email: emailLower })) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }
    if (await Student.findOne({ studentId })) {
      return res.status(409).json({ success: false, message: 'Student ID already registered' });
    }

    // hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);

    const student = await Student.create({
      name,
      email: emailLower,
      studentId,
      password: hashedPassword,
      preferredClub,
    });

    res.status(201).json({ success: true, message: 'Student registered successfully', data: student });
  } catch (err) {
    next(err);   // send error to the error handler in server.js
  }
};

// POST /api/students/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const errorMessage = 'Incorrect email or password';   // same message for both cases

    const student = await Student.findOne({ email: email.toLowerCase() });
    if (!student) {
      return res.status(401).json({ success: false, message: errorMessage });
    }

    // compare typed password with stored hash
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: errorMessage });
    }

    // create token so student can open profile later
    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.status(200).json({ success: true, message: 'Login successful', token, data: student });
  } catch (err) {
    next(err);
  }
};

// GET /api/students/profile  (auth middleware already put student in req.student)
const getProfile = (req, res) => {
  res.status(200).json({ success: true, data: req.student });
};

module.exports = { signup, login, getProfile };
