
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ProjectDetails from './pages/ProjectDetails';
import AddProject from './pages/AddProject';
import EditProject from './pages/EditProject';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Dashboard />} />
      <Route path='/project/:id' element={<ProjectDetails />} />
      <Route path='/add' element={<PrivateRoute><AddProject /></PrivateRoute>} />
      <Route path='/edit/:id' element={<PrivateRoute><EditProject /></PrivateRoute>} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />
    </Routes>
  );
}

export default App;

