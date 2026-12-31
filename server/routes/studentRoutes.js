const express = require('express');
const router = express.Router();

const Student = require('../models/Student');

const handleError = (res, error) => {
  if (error.code === 11000) {
    const field = Object.keys(error.keyPattern)[0];

    return res.status(409).json({
      message: `${field} is already registered. Please use a different ${field}.`
    });
  }

  res.status(400).json({
    message: error.message
  });
};


// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();

    res.status(200).json(students);

  } catch (error) {
    handleError(res, error);
  }
});


// Register a new student
router.post('/', async (req, res) => {
  try {
    const newStudent = new Student(req.body);

    const savedStudent = await newStudent.save();

    res.status(201).json({
      message: 'Student registered successfully',
      student: savedStudent
    });

  } catch (error) {
    handleError(res, error);
  }
});


// Get student by ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json(student);

  } catch (error) {
    handleError(res, error);
  }
});


// Update student by ID
router.patch('/:id', async (req, res) => {
  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json({
      message: 'Student updated successfully',
      student: updatedStudent
    });

  } catch (error) {
    handleError(res, error);
  }
});


// Delete student by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({
        message: 'Student not found'
      });
    }

    res.status(200).json({
      message: 'Student deleted successfully',
      student: deletedStudent
    });

  } catch (error) {
    handleError(res, error);
  }
});

module.exports = router;