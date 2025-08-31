import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ResourceLibrary from './components/ResourceLibrary';
import SearchAndFilter from './components/SearchAndFilter';
import CommunityForum from './components/CommunityForum';
import LensFeature from './components/LensFeature';
import PersonalDashboard from './components/PersonalDashboard';
import InteractiveQuiz from './components/InteractiveQuiz';
import AuthSystem from './components/AuthSystem';

function App() {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('eduApp_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('eduApp_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('eduApp_user');
    setCurrentPage('dashboard');
  };

  if (!isAuthenticated) {
    return <AuthSystem onLogin={handleLogin} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <PersonalDashboard user={user} />;
      case 'library':
        return <ResourceLibrary user={user} />;
      case 'search':
        return <SearchAndFilter />;
      case 'community':
        return <CommunityForum user={user} />;
      case 'lens':
        return <LensFeature user={user} />;
      case 'quiz':
        return <InteractiveQuiz user={user} />;
      default:
        return <PersonalDashboard user={user} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <Header user={user} onLogout={handleLogout} />
      <div className="flex flex-1">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-7xl mx-auto">
            {renderCurrentPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;