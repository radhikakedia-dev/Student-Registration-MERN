
import { useState } from 'react';

function EditStudentForm({ student }) {
  const [formData, setFormData] = useState({
    studentName: student.studentName,
    studentAddress: student.studentAddress,
    studentAge: student.studentAge,
    email: student.email,
    phone: student.phone
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${student._id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            ...formData,
            studentAge: Number(formData.studentAge)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update student');
      }

      alert('Student updated successfully!');

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="edit-student-form">
      <h3>Edit Student Details</h3>

      <form className="edit-student-grid" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Student Name</label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Student Age</label>
          <input
            type="number"
            name="studentAge"
            value={formData.studentAge}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group edit-address-field">
          <label>Student Address</label>
          <textarea
            name="studentAddress"
            value={formData.studentAddress}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="edit-form-actions">
          <button type="submit" className="register-btn">
            Update Student
          </button>
        </div>

      </form>
    </div>
  );
}

export default EditStudentForm;
