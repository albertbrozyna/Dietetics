import React from 'react';
import './recipe.css';
import TopNavbar from '../components/Navbar';
import RecipeList from '../components/RecipeList';

function Recipe() {
    return (
        <>
            <TopNavbar />
            <div className="recipe-page-wrapper">
                <div className="recipe-container">
                    <RecipeList />
                </div>
            </div>
        </>
    );
}

export default Recipe;
