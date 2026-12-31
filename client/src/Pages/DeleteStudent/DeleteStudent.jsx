import { useState } from 'react';
import { FaUserMinus } from 'react-icons/fa';
import StudentDetails from '../ReadStudent/StudentDetails';

function DeleteStudent() {
  const [studentId, setStudentId] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  // Search student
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
        throw new Error(data.message || 'Student not found');
      }

      setStudent(data);

    } catch (error) {
      setError(error.message);
    }
  };

  // Delete student
  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.studentName}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${student._id}`,
        { method: 'DELETE' }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete student');
      }

      alert('Student deleted successfully!');

      setStudent(null);
      setStudentId('');
      setError('');

    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="delete-student-container">

      <div className="form-title">
        <div className="form-title-icon">
          <FaUserMinus />
        </div>

        <div>
          <h2>Delete Student</h2>
          <p>Enter Student ID to delete a student record.</p>
        </div>
      </div>

      <form className="student-search-form" onSubmit={handleSubmit}>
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
          <FaUserMinus />
          Search Student
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {student && (
        <>
          <StudentDetails student={student} />

          <button
            type="button"
            className="student-search-btn"
            onClick={handleDelete}
            style={{ marginTop: '20px', backgroundColor: '#dc2626' }}
          >
            <FaUserMinus />
            Delete Student
          </button>
        </>
      )}

    </div>
  );
}

export default DeleteStudent;