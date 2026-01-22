import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Booking } from './pages/Booking';
import { Auth } from './pages/Auth';
import { UserDashboard } from './pages/UserDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { About } from './pages/About';
import { User, UserRole } from './types';

function App() {
  const [user, setUser] = useState<User | null>(null);

  // Simple mock login function passed to Auth page
  const handleLogin = (role: UserRole) => {
    const mockUser: User = {
      id: '123',
      name: role === UserRole.ADMIN ? 'Admin User' : 'John Doe',
      email: role === UserRole.ADMIN ? 'admin@tds.com' : 'john@example.com',
      role: role,
      vehicles: role === UserRole.USER ? [{ id: 'v1', brand: 'Porsche', model: '911 Carrera' }] : []
    };
    setUser(mockUser);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <Layout user={user} logout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/booking" element={<Booking user={user} />} />
          <Route path="/login" element={!user ? <Auth onLogin={handleLogin} /> : <Navigate to={user.role === UserRole.ADMIN ? "/admin" : "/dashboard"} />} />
          
          <Route 
            path="/dashboard" 
            element={
              user && user.role !== UserRole.GUEST 
                ? <UserDashboard user={user} /> 
                : <Navigate to="/login" />
            } 
          />
          
          <Route 
            path="/admin" 
            element={
              user && user.role === UserRole.ADMIN 
                ? <AdminDashboard /> 
                : <Navigate to="/" />
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;