import { useState } from 'react';
import { FaSearch, FaUserEdit} from 'react-icons/fa';

import EditStudentForm from './EditStudentForm';
import './UpdateStudent.css';

function UpdateStudent() {
  const [studentId, setStudentId] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!studentId.trim()) {
      setError('Please enter a Student ID');
      setStudent(null);
      return;
    }

    try {
      setError('');
      setStudent(null);

      const response = await fetch(`http://localhost:5000/api/students/${studentId.trim()}`);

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
    <div className="update-student-container">

      <div className="form-title">
        <div className="form-title-icon">
          <FaUserEdit />
        </div>
        <div>
          <h2>Update Student</h2>
          <p>Enter Student ID to update student details.</p>
        </div>
      </div>

      <form className="student-search-form" onSubmit={handleSearch}>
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

      {student && <EditStudentForm student={student} />}

    </div>
  );
}

export default UpdateStudent;