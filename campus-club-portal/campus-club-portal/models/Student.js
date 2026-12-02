// models/Student.js - shape of a student document stored in MongoDB
const mongoose = require('mongoose');

const CLUBS = ['Coding Club', 'Robotics Club', 'Cultural Club', 'Sports Club'];

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  studentId: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },                 // stored as hash
  preferredClub: { type: String, required: true, enum: CLUBS },
  registrationDate: { type: Date, default: Date.now },        // auto date and time
});

// remove password from the JSON we send back
studentSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password;
    delete ret.__v;
    return ret;
  },
});

const Student = mongoose.model('Student', studentSchema);
module.exports = Student;
module.exports.CLUBS = CLUBS;
