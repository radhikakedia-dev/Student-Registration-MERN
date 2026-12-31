import { FaGraduationCap } from 'react-icons/fa';
import './Header.css';

function Header() {
  return (
    <header className="header">

      <div className="logo-section">
        <div className="logo-icon">
          <FaGraduationCap />
        </div>

        <div>
          <h2>Student Portal</h2>
          <span>Registration Management System</span>
        </div>
      </div>

    </header>
  );
}

export default Header;