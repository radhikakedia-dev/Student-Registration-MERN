
import { useEffect, useState } from 'react';
import './Home.css';

function Home() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/students');

        if (!response.ok) {
          throw new Error('Failed to fetch students');
        }

        const data = await response.json();
        setStudents(data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="home-container">

      <div className="welcome-section">
        <span className="welcome-label">STUDENT MANAGEMENT PORTAL</span>
        <h1>Welcome, Admin!</h1>
        <p>Manage student registration and records easily from one place.</p>
      </div>

      <section className="students-card">

        <div className="students-card-header">
          <div className="students-icon">🎓</div>
          <h2>Student Registration System</h2>
          <p>View and manage your registered student records.</p>
        </div>

        <div className="students-list-header">
          <h3>Registered Students</h3>
          <span>Total Students: {students.length}</span>
        </div>

        {loading && <p>Loading students...</p>}

        {error && <p className="error-message">{error}</p>}

        {!loading && !error && students.length === 0 && (
          <p className="empty-message">
            No students registered yet.
          </p>
        )}

        {!loading && !error && students.length > 0 && (
          <div className="students-table-container">
            <table className="students-table">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Age</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student._id}>
                    <td>{student._id}</td>
                    <td>{student.studentName}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    <td>{student.studentAge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </section>
    </div>
  );
}

export default Home;
