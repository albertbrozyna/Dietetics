import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'
import Register from './pages/register.jsx';
import { Route,Routes,BrowserRouter } from 'react-router-dom';
import Login from './pages/login.jsx';
import Blog from './pages/blog.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/blog" element={<ProtectedRoute element={<Blog />} />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);