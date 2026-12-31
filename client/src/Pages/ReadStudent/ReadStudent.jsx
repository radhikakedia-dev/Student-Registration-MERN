
import { useState } from 'react';

import { FaSearch } from 'react-icons/fa';

import StudentDetails from './StudentDetails';

import './ReadStudent.css';

function ReadStudent() {

  const [studentId, setStudentId] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  // Search student by ID
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!studentId.trim()) {
      setError('Please enter a Student ID');
      setStudent(null);
      return;
    }

    try {
      setError('');
      setStudent(null);

      const response = await fetch(
        `http://localhost:5000/api/students/${studentId.trim()}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch student');
      }

      setStudent(data);

    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="read-student-container">

      <div className="form-title">
        <div className="form-title-icon">
          <FaSearch />
        </div>

        <div>
          <h2>Search Student</h2>
          <p>Enter Student ID to view student details.</p>
        </div>
      </div>

      <form
        className="student-search-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">
          <label>Student ID</label>

          <input
            type="text"
            placeholder="Enter student ID"
            value={studentId}
            onChange={(event) => setStudentId(event.target.value)}
          />
        </div>

        <button type="submit" className="student-search-btn">
          <FaSearch />
          Search Student
        </button>

      </form>

      {error && <p className="error-message">{error}</p>}

      {student && <StudentDetails student={student} />}

    </div>
  );
}

export default ReadStudent;