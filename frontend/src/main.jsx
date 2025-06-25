import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'
import Register from './pages/register.jsx';
import { Route,Routes,BrowserRouter } from 'react-router-dom';
import Login from './pages/login.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import MealsPlan from './pages/mealsPlan.jsx';
import ClientInfo from './pages/clientInfo.jsx';
import Diets from './pages/diets.jsx';
import Recipe from './pages/recipe.jsx';
import ChangeClient from './pages/changeClient.jsx';
import AddClient from './pages/dietetic/clients/addClient.jsx';
import ModifyDiet from './pages/modifyDiet.jsx';
import DietsModifyDiet from './pages/dietsModifyDiet.jsx';
import AddDiet from './pages/addDiet.jsx';
import RecipesView from './pages/recipesView.jsx';
import RecipeEdit from './pages/RecipeEdit.jsx';
import RecipeAdd from "./pages/addRecipe.jsx";
import ReportForm from "./pages/report.jsx";
import ClientMealPlan from "./pages/client/features/meals-plan/ClientMealPlan.jsx";
import ClientMyInfo from "./pages/client/features/client-info/clientMyInfo.jsx";
import EditMealForm from "./components/EditMealForm.jsx";
import EditMealForClient from "./pages/dietetic/meals-plan/edit-meal-for-client/editMealForClient.jsx";
import AddMeal from "./pages/dietetic/meals-plan/edit-meal-for-client/addMeal.jsx";
import ChooseDiet from "./pages/dietetic/meals-plan/edit-meal-for-client/chooseDiet.jsx";

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Login />} />
          <Route
              path="/changeClient"
              element={
                  <ProtectedRoute>
                      <ChangeClient />
                  </ProtectedRoute>
              }
          />
          <Route path="/register" element={<Register />} />
          <Route path="/mealsPlan" element={<MealsPlan />} />
          <Route path="/clientInfo" element={<ClientInfo />} />
          <Route path="/diets" element={<Diets />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route path="/addClient" element={<AddClient />} />
          <Route path="/modifyDiet" element={<ModifyDiet />} />
          <Route path="/report/:reportID" element={<ReportForm />} />
          <Route path="/dietsModifyDiets" element={<DietsModifyDiet />} />
          <Route path="/addDiet" element={<AddDiet />} />
          <Route path="/recipesView/:recipeID" element={<RecipesView />} />
          <Route path="/recipes/edit/:recipeID" element={<RecipeEdit />} />
          <Route path="/recipes/add" element={<RecipeAdd/>} />
          <Route path="/client/meals-plan" element={<ClientMealPlan/>} />
          <Route path="/client/my-info" element={<ClientMyInfo/>} />
          <Route path="/meals/edit-day" element={<EditMealForm/>} />
          <Route path="/meals/edit-day/edit-recipe" element={<EditMealForClient/>}/>
          <Route path="/meals/edit-day/addMeal" element={<AddMeal/>}/>
          <Route path="/meals/edit-day/choose-diet" element={<ChooseDiet/>}/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);