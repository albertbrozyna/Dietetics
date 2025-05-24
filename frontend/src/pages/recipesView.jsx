import React, {useEffect} from 'react';
import './recipesView.css';
import RecipeView from '../components/RecipeView';

function RecipesView() {
    useEffect(() => {
        document.body.classList.add('recipes-view-bg');

        return () => {
            document.body.classList.remove('recipes-view-bg');
        };
    }, []);

    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <RecipeView />
        </div>
    );
}

export default RecipesView;
