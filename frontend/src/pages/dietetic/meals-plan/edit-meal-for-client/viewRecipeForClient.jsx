import React, {useEffect, useState} from 'react';
import {
    Card, Button, Row, Col, CloseButton,
    ListGroup,
} from 'react-bootstrap';
import {useLocation, useNavigate} from 'react-router-dom';
import {IMAGE_PATH} from '../../../../constans/config.js';
import './editMealForClient.css';

const ViewRecipeForClient = () => {
    const navigate = useNavigate();
    const location = useLocation()

    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [imageSrc, setImageSrc] = useState(null);
    const recipeData = location.state?.recipe;

    useEffect(() => {
        if (!recipeData) {
            setError("No recipe data found");
        } else {
            setRecipe(recipeData);
            if (recipeData.imageUrl) {
                setImageSrc(`${IMAGE_PATH}/${recipeData.imageUrl}`);
                console.log(imageSrc)
            }
        }
    }, [recipeData]);

    const displayUnit = (unit) => {
        const map = {
            GRAM: 'g',
            KILOGRAM: 'kg',
            MILLILITERS: 'ml',
            LITERS: 'l'
        };
        return map[unit] || unit;
    };


    // Navigate to edit recipe and pass it
    const handleNavigateEditRecipe = () => {
        navigate("/meals/view-day/view-recipe/edit-recipe",{
            state:{recipeData}
        });
    }


    if (error) return <div className="text-danger text-center mt-5">{error}</div>;
    if (!recipe) return <div className="text-center mt-5">Loading recipe...</div>;

    return (
        <>
            <Card className="p-4 shadow recipe-view-card">
                <CloseButton
                    className="recipe-close-btn"
                    onClick={() => navigate(-1)}
                />

                <h2 className="recipe-title text-center mb-2">{recipe.name}</h2>
                <h5 className="recipe-subtitle text-center mb-4">{recipe.mealType}</h5>

                <Row className="gy-4">
                    <Col md={6} >

                        <img
                            src={imageSrc}
                            alt="No image found"
                            className="img-fluid rounded recipe-img"
                            onError={(e) => {
                                if (!e.target.src.includes("placeholder.jpg")) {
                                    setImageSrc("/placeholder.jpg");
                                }
                            }}
                        />


                        <div className="d-flex justify-content-center mt-3 gap-2">
                            <Button variant="success" className="w-50"
                                onClick={handleNavigateEditRecipe}
                            >Edit recipe</Button>

                        </div>
                    </Col>

                    <Col md={6}>
                        <h5 className="section-heading">Ingredients</h5>
                        <ListGroup variant="flush">
                            {recipe.ingredientList?.map((item, idx) => (
                                <ListGroup.Item key={idx} className="ingredient-item">
                                    • {item.product.name} – {item.quantity} {displayUnit(item.unit)}
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Col>
                </Row>

                <h5 className="section-heading mt-5">Preparation</h5>
                <div className="prep-steps">{recipe.preparationSteps}</div>
            </Card>

        </>
    );
};

export default ViewRecipeForClient;
