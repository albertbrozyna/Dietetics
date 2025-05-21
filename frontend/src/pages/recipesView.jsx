import React from 'react';
import './recipesView.css';
import RecipeView from '../components/RecipeView';

function RecipesView() {
    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <RecipeView />
        </div>
    );
}

export default RecipesView;
