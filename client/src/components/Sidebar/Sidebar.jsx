import {FaUserPlus, FaSearch, FaUserEdit, FaUserMinus, FaHome} from 'react-icons/fa';

import './Sidebar.css';

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">

      <div className="sidebar-heading">MAIN MENU</div>

      <nav className="sidebar-nav">

        <button
          className={`nav-button ${activePage === 'home' ? 'active' : ''}`}
          onClick={() => setActivePage('home')}
        >
          <FaHome />
          <span>Home</span>
        </button>

        <button
          className={`nav-button ${activePage === 'create' ? 'active' : ''}`}
          onClick={() => setActivePage('create')}
        >
          <FaUserPlus />
          <span>Create Student</span>
        </button>

        <button
          className={`nav-button ${activePage === 'read' ? 'active' : ''}`}
          onClick={() => setActivePage('read')}
        >
          <FaSearch />
          <span>Read Student</span>
        </button>

        <button
          className={`nav-button ${activePage === 'update' ? 'active' : ''}`}
          onClick={() => setActivePage('update')}
        >
          <FaUserEdit />
          <span>Update Student</span>
        </button>

        <button
          className={`nav-button ${activePage === 'delete' ? 'active' : ''}`}
          onClick={() => setActivePage('delete')}
        >
          <FaUserMinus />
          <span>Delete Student</span>
        </button>

      </nav>

      <div className="sidebar-bottom">
        Student Management
        <p>Manage records efficiently</p>
      </div>

    </aside>
  );
}

export default Sidebar;