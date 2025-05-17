import React from 'react';
import { Card, Button } from 'react-bootstrap';
import RecipeItem from './RecipeItem';

const recipes = [
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego"
];

const RecipeList = () => {
    return (
        <Card className="p-5 shadow card">
            <div className="position-relative text-center mb-3">
                <h2 className="recipe-title m-0">Recipes</h2>
                <Button className="add-recipe-btn position-absolute end-0 top-50 translate-middle-y">
                    Add recipe
                </Button>
            </div>
            <hr className="recipe-divider"/>
            <div className="recipe-scroll-area">
                {recipes.map((title, idx) => (
                    <RecipeItem key={idx} title={title}/>
                ))}
            </div>
        </Card>
    );
};

export default RecipeList;
