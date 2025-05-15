import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'
import Register from './pages/register.jsx';
import { Route,Routes,BrowserRouter } from 'react-router-dom';
import Login from './pages/login.jsx';
import Blog from './pages/blog.jsx';
import AddClient from './pages/addClient.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import AddPostForm from './features/blog/AddPostForm.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import MealsPlan from './pages/mealsPlan.jsx';
import ClientInfo from './pages/clientInfo.jsx';
import Diets from './pages/diets.jsx';
import Recipe from './pages/recipe.jsx';
import ChangeClient from './pages/changeClient.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/mealsPlan" element={<MealsPlan />} />
          <Route path="/clientInfo" element={<ClientInfo />} />
          <Route path="/diets" element={<Diets />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route path="/changeClient" element={<ChangeClient />} />
          <Route path="/blog" element={<ProtectedRoute element={<Blog />} />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);