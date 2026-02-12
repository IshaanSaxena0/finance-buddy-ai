import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import ChatScreen from './screens/ChatScreen';
import DashboardScreen from './screens/DashboardScreen';
import './App.css';

// This component handles the active class for the current tab
const NavBar = () => {
  const location = useLocation();
  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${location.pathname === "/" ? "active" : ""}`}>
        💬 Chat
      </Link>
      <Link to="/dashboard" className={`nav-item ${location.pathname === "/dashboard" ? "active" : ""}`}>
        📊 Analytics
      </Link>
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <div className="content-area">
          <Routes>
            <Route path="/" element={<ChatScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
          </Routes>
        </div>
        <NavBar />
      </div>
    </BrowserRouter>
  );
}

export default App;