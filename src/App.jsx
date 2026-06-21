import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './Components/Register';
import Login from './Components/Login';
import QuestionPage from './Components/QuestionPage';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route 
            path="/register" 
            element={isLoggedIn ? <Navigate to="/questions" /> : <Register />} 
          />
          <Route 
            path="/login" 
            element={isLoggedIn ? <Navigate to="/questions" /> : <Login onLogin={handleLogin} />} 
          />
          <Route 
            path="/questions" 
            element={
              isLoggedIn ? 
              <QuestionPage user={user} onLogout={handleLogout} /> : 
              <Navigate to="/login" />
            } 
          />
          <Route path="/" element={<Navigate to="/register" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
