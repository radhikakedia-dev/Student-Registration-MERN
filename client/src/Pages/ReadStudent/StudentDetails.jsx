
import {FaUser, FaMapMarkerAlt, FaCalendarAlt, FaEnvelope, FaPhone} from 'react-icons/fa';

import './StudentDetails.css';

function StudentDetails({ student }) {

  return (
    <div className="student-details">

      <h3>Student Details</h3>

      <p>
        <FaUser />
        <strong>Name:</strong> {student.studentName}
      </p>

      <p>
        <FaMapMarkerAlt />
        <strong>Address:</strong> {student.studentAddress}
      </p>

      <p>
        <FaCalendarAlt />
        <strong>Age:</strong> {student.studentAge}
      </p>

      <p>
        <FaEnvelope />
        <strong>Email:</strong> {student.email}
      </p>

      <p>
        <FaPhone />
        <strong>Phone:</strong> {student.phone}
      </p>

      <p>
        <strong>Student ID:</strong> {student._id}
      </p>

    </div>
  );
}

export default StudentDetails;