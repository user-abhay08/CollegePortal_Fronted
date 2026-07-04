import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, token, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0b0f19]">
        <div className="h-12 w-12 animate-spin rounded-full border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }
  
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }
  
  if (allowedRoles && (!user.role || !allowedRoles.includes(user.role.name))) {
    const homeRedirect = 
      user.role?.name === 'admin' ? '/admin-dashboard' :
      user.role?.name === 'faculty' ? '/faculty-dashboard' : '/student-dashboard';
      
    return <Navigate to={homeRedirect} replace />;
  }
  
  return children;
};

export default ProtectedRoute;
