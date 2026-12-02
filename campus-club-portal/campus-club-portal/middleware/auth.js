// middleware/auth.js - checks the login token before showing profile
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');

const auth = async (req, res, next) => {
  try {
    // token comes in header like:  Authorization: Bearer <token>
    const header = req.headers.authorization || '';
    const token = header.split(' ')[1];

    if (!token) {
      return res.status(401).json({ success: false, message: 'Please login first' });
    }

    const data = jwt.verify(token, process.env.JWT_SECRET);   // throws error if token is wrong
    const student = await Student.findById(data.id);
    if (!student) {
      return res.status(401).json({ success: false, message: 'Please login first' });
    }

    req.student = student;   // keep student for next function
    next();
  } catch (err) {
    // wrong or expired token
    res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }
};

module.exports = auth;
