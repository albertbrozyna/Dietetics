import React from 'react';
import { Card, Button } from 'react-bootstrap';
import RecipeItem from './RecipeItem';

const recipes = [
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
    "Schabowe i żeberka w sosie :)* wie z czego",
];

const RecipeList = () => {
    return (
        <Card className="p-4 shadow-sm">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="text-success text-center w-100">Recipies</h3>
                <Button variant="success">Add recipe</Button>
            </div>
            <hr className="border-danger" />
            {recipes.map((title, idx) => (
                <RecipeItem key={idx} title={title} />
            ))}
        </Card>
    );
};

export default RecipeList;
