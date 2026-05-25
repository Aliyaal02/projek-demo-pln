import React, { useState } from 'react';
import './App.css';
import Login from './Login';
import Dashboard from './components/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const handleLogin = (data) => {
    setUser(data);
    if (data.token) localStorage.setItem('token', data.token);
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div className="App">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
