import React, {useEffect, useState} from 'react';
import {
    Card, Button, Row, Col, CloseButton,
    ListGroup, Modal
} from 'react-bootstrap';
import {useLocation, useNavigate} from 'react-router-dom';
import {IMAGE_PATH, RECIPE_API} from '../../../../constans/config.js';
import './editMealForClient.css';

const EditMealForClient = () => {
    const navigate = useNavigate();
    const location = useLocation()

    const [recipe, setRecipe] = useState(null);
    const [error, setError] = useState(null);
    const [showConfirm, setShowConfirm] = useState(false);
    const [imageSrc, setImageSrc] = useState(null);
    const recipeData = location.state?.recipe;

    useEffect(() => {
        if (!recipeData) {
            setError("No recipe data found");
        } else {
            setRecipe(recipeData);
            if (recipeData.imageUrl) {
                setImageSrc(`${IMAGE_PATH}/${recipeData.imageUrl}`);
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

    const confirmDelete = () => setShowConfirm(true);
    const cancelDelete = () => setShowConfirm(false);

    const handleDelete = async () => {

    };

    if (error) return <div className="text-danger text-center mt-5">{error}</div>;
    if (!recipe) return <div className="text-center mt-5">Loading recipe...</div>;

    return (
        <>
            <Card className="p-4 shadow recipe-view-card">
                <CloseButton
                    className="recipe-close-btn"
                    onClick={() => navigate("/recipes")}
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


                        <div className="d-flex justify-content-between mt-3 gap-2">
                            <Button variant="success" className="w-50"
                                //onClick={}
                            >Edit</Button>
                            <Button variant="danger" className="w-50" onClick={confirmDelete}>Delete</Button>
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

            <Modal show={showConfirm} onHide={cancelDelete} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="text-center w-100">Confirm Deletion</Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">Are you sure you want to delete this recipe?</Modal.Body>
                <Modal.Footer className="justify-content-center">
                    <Button variant="secondary" className="w-25" onClick={cancelDelete}>Cancel</Button>
                    <Button variant="danger" className="w-25" onClick={handleDelete}>Yes, Delete</Button>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default EditMealForClient;
