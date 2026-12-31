
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentName: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
    minlength: [2, 'Name must contain at least 2 characters']
  },

  studentAddress: {
    type: String,
    required: [true, 'Student address is required'],
    trim: true
  },

  studentAge: {
    type: Number,
    required: [true, 'Student age is required'],
    min: [1, 'Age must be at least 1'],
    max: [100, 'Age cannot exceed 100']
  },

  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    unique: true
  },

  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9]{10}$/, 'Phone number must contain exactly 10 digits'],
    unique: true
  }
});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
