import React, { useState } from 'react';
import ContactList from './components/ContactList';
import DealList from './components/DealList';
import DealPipeline from './components/DealPipeline';
import TaskList from './components/TaskList';
import Login from './components/Login';
import Signup from './components/Signup';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider, useAuth } from './auth';
import './App.css';

import DashboardStats from './components/DashboardStats';
import Notes from './components/Notes';
import Reports from './components/Reports';
import Settings from './components/Settings';
import ActivityLog from './components/ActivityLog';

const MainOverview: React.FC = () => (
  <>
    <div className="section">
      <h2>Dashboard</h2>
      <DashboardStats />
      <p className="dashboard-welcome">Welcome to your CRM! Use the navigation bar to manage your contacts, deals, and tasks.</p>
    </div>
    <div className="section">
      <ContactList />
    </div>
    <div className="section">
      <DealPipeline />
      <DealList />
    </div>
  </>
);

const MainApp: React.FC = () => {
  const { token, logout } = useAuth();
  const [showSignup, setShowSignup] = useState(false);
  const [page, setPage] = useState('main');

  if (!token) {
    return showSignup ? (
      <Signup onSwitch={() => setShowSignup(false)} />
    ) : (
      <Login onSwitch={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar page={page} setPage={setPage} onLogout={logout} />
      <div className={`app-container main-content ${['reports', 'settings', 'activity', 'notes'].includes(page) ? 'full-screen-content' : ''}`}>
        {page === 'main' && <MainOverview />}
        {page === 'notes' && <Notes />}
        {page === 'reports' && <Reports />}
        {page === 'settings' && <Settings />}
        {page === 'activity' && <ActivityLog />}
        {page === 'tasks' && <TaskList />}
      </div>
      <Footer />
    </div>
  );
};

const App: React.FC = () => (
  <AuthProvider>
    <MainApp />
  </AuthProvider>
);

export default App;
