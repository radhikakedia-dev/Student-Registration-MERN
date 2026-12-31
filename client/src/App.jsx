import { useState } from 'react';
import './App.css';

import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Footer from './components/Footer/Footer';

import Home from './Pages/Home/Home';
import CreateStudent from './Pages/CreateStudent/CreateStudent';
import ReadStudent from './Pages/ReadStudent/ReadStudent.jsx';
import UpdateStudent from './Pages/UpdateStudent/UpdateStudent.jsx';
import DeleteStudent from './Pages/DeleteStudent/DeleteStudent.jsx';

function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="app-container">

      <Header />

      <div className="main-layout">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
        />

        <main className="main-content">

          {activePage === 'home' && <Home />}

          {activePage === 'create' && <CreateStudent />}
          
          {activePage === 'read' && <ReadStudent />}

          {activePage === 'update' && <UpdateStudent />}

          {activePage === 'delete' && <DeleteStudent />}

        </main>

      </div>

      <Footer />

    </div>
  );
}

export default App;