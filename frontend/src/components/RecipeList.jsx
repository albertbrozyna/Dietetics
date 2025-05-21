import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import RecipeItem from './RecipeItem';
import {RECIPE_API } from '../constans/config'

const RecipeList = () => {
    const [recipes,setRecipes] = useState([]);



    const fetchRecipes = anync () => {
        try{
        const response = await axios.get(`${RECIPE_API}/getrecipes`, {
            withCredentials: true
        });

            console.log("Fetched clients:", response.data);
            setRecipes(response.data); // Set recipes here
            console.log("Clients in state:", clients);

        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    }

    
      useEffect(() => {   
           fetchRecipes();
        }, []);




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
