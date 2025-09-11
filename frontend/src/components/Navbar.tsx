import React from 'react';

interface NavbarProps {
  page: string;
  setPage: (page: string) => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ page, setPage, onLogout }) => (
  <nav className="navbar">
    <div className="nav-logo">CRM</div>
    <div className="nav-links">
  <button className={page === 'main' ? 'active' : ''} onClick={() => setPage('main')}>Overview</button>
  <button className={page === 'notes' ? 'active' : ''} onClick={() => setPage('notes')}>Notes</button>
  <button className={page === 'reports' ? 'active' : ''} onClick={() => setPage('reports')}>Reports</button>
  <button className={page === 'settings' ? 'active' : ''} onClick={() => setPage('settings')}>Settings</button>
  <button className={page === 'activity' ? 'active' : ''} onClick={() => setPage('activity')}>Activity Log</button>
  <button className="logout-btn" onClick={onLogout}>Logout</button>
    </div>
  </nav>
);

export default Navbar;
