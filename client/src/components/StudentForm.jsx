import { useState } from 'react';

import {FaUser, FaMapMarkerAlt, FaCalendarAlt, FaEnvelope, FaPhone, FaUserPlus} from 'react-icons/fa';

import './StudentForm.css';

function StudentForm() {

  // Store all student form values
  const [formData, setFormData] = useState({
    studentName: '',
    studentAddress: '',
    studentAge: '',
    email: '',
    phone: ''
  });

  // Handle changes in input fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Handle form submission
  const handleSubmit = async (event) => {
  event.preventDefault();

  try {
    const response = await fetch('http://localhost:5000/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        ...formData,
        studentAge: Number(formData.studentAge)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to register student');
    }

    alert('Student registered successfully!');

    console.log(data);

    setFormData({
      studentName: '',
      studentAddress: '',
      studentAge: '',
      email: '',
      phone: ''
    });

  } catch (error) {
    console.error('Registration error:', error.message);
    alert(error.message);
  }
};

  return (
    <div className="student-form-container">

      <div className="form-title">
        <div className="form-title-icon">
          <FaUserPlus />
        </div>

        <div>
          <h2>Register New Student</h2>
          <p>Fill in the details to register a student.</p>
        </div>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label><FaUser /> Student Name</label>
          <input
            type="text"
            name="studentName"
            placeholder="Enter student name"
            value={formData.studentName}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label><FaMapMarkerAlt /> Student Address</label>
          <textarea
            name="studentAddress"
            placeholder="Enter student address"
            rows="3"
            value={formData.studentAddress}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label><FaCalendarAlt /> Student Age</label>
          <input
            type="number"
            name="studentAge"
            placeholder="Enter student age"
            value={formData.studentAge}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label><FaEnvelope /> Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label><FaPhone /> Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="register-btn">
          <FaUserPlus />
          Register Student
        </button>

      </form>
    </div>
  );
}

export default StudentForm;