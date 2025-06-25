import {Card, Form, Row, Col, Button, Modal} from 'react-bootstrap';
import {useNavigate, useLocation} from 'react-router-dom';
import theme from "../../../../constans/theme.js";
import colors from "../../../../constans/colors.js";
import axios from "axios";
import {DIET_API} from "../../../../constans/config.js";
import {useEffect, useState} from "react";

const ViewMealForClient = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dietitian, setDietitian] = useState(null);
    const [clientId, setClientId] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const {day, date, meals} = location.state || {};

    const dietApi = axios.create({
        baseURL: DIET_API,
        timeout: 5000
    });

    useEffect(() => {
        console.log(meals)
        const dietitian = JSON.parse(localStorage.getItem('user'));
        const clientId = JSON.parse(localStorage.getItem('selectedClient'));

        if (!dietitian || !clientId) {
            console.error("Please select a client first");
            return;
        }

        setDietitian(dietitian);
        setClientId(clientId);
    }, []);

    const handleSave = () => {
        // Convert array to map using time as key
        const mealMap = meals.reduce((acc, meal) => {
            const {time, ...recipeWithoutTime} = meal;
            acc[time] = recipeWithoutTime;
            return acc;
        }, {});

        dietApi
            .put('/update-day', mealMap, {
                params: {
                    dietitianId: dietitian.id,
                    clientId,
                    date
                },
                withCredentials: true
            })
            .then(() => navigate("/mealsPlan"))
            .catch(err => {
                console.error("Error saving meals:", err);
                alert("An error occurred while saving meals.");
            });
    };

    const handleModify = () => {
        // Navigate to select meal screen and pass meals list
        navigate("/meals/view-day/modify-meal", {
                state: {day, date, meals}
            }
        );
    };

    const handleChooseDiet = () => {
        navigate("/meals/view-day/choose-diet", {
                state: {day, date, meals}
            }
        );
    };

    const handleShowConfirmModal = () => setShowConfirmModal(true);
    const handleCloseConfirmModal = () => setShowConfirmModal(false);

    const handleClearAllMeals = () => {
        dietApi
            .put(
                '/update-day',         // 1) URL
                {},                  // 2) body = null
                {                      // 3) config
                    params: {
                        dietitianId: dietitian.id,
                        clientId,
                        date
                    },
                    withCredentials: true
                }
            )
            .then(() => {
                setShowConfirmModal(false);
                navigate("/mealsPlan");
            })
            .catch(err => {
                console.error("Error clearing meals:", err);
                alert("An error occurred while clearing meals.");
            });
    };

    const handleNavigateToRecipe = (meal) => {
        navigate(`/meals/view-day/view-recipe`, {
            state: {
                recipe: meal
            }
        });
    };

    return (
        <div>
            {/*Logo dietetics*/}
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                fontFamily: theme.fonts.body,
                textAlign: 'center',
                paddingBottom: '20px'
            }}>
                Dietitian<span style={{color: colors.primary_green, fontFamily: theme.fonts.body}}>+</span>
            </h1>

            <Card className="pb-5 pt-1 shadow-sm col-6" style={{margin: 'auto'}}>

                {/*Close button*/}
                <Button
                    variant="outline-secondary"
                    size="sm"
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        zIndex: 10
                    }}
                    onClick={() => navigate(-1)} // Go back to previous page
                >
                    X
                </Button>

                <Form className="mt-2">
                    <div className="text-center mt-4">
                        <h2 className="mb-4">Meals for {day} - {date}</h2>

                        {meals && meals.length > 0 ? (
                            meals.map((meal, index) => (
                                <Card key={index} className="mb-4 shadow-sm"
                                      style={{maxWidth: '600px', margin: '0 auto'}}
                                      onClick={() => handleNavigateToRecipe(meal)}>
                                    <Card.Body>
                                        <h4 className="text-success mb-2">{meal.name}</h4>
                                        <p><strong>Time:</strong> {meal.time}</p>
                                        <p><strong>Type:</strong> {meal.mealType}</p>

                                        <hr/>

                                        <Row>
                                            <Col><strong>Calories:</strong> {meal.totalKcal} kcal</Col>
                                            <Col><strong>Protein:</strong> {meal.totalProtein} g</Col>
                                            <Col><strong>Fats:</strong> {meal.totalFats} g</Col>
                                            <Col><strong>Carbs:</strong> {meal.totalCarbs} g</Col>
                                        </Row>

                                        <hr/>

                                        {meal.ingredientList && meal.ingredientList.length > 0 && (
                                            <>
                                                <h6 className="mt-3 text-primary">Ingredients:</h6>
                                                <ul className="text-start">
                                                    {meal.ingredientList.map((ing, i) => (
                                                        <li key={i}>
                                                            {ing.quantity} {ing.unit} {ing.name}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </>
                                        )}
                                    </Card.Body>
                                </Card>
                            ))
                        ) : (
                            <p>No meals planned.</p>
                        )}
                    </div>


                    <Row className="mb-3">
                        {/*Save meals*/}
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleSave}>Save changes</Button>
                        </Col>
                        {/*Delete all meals*/}
                        <Col className="d-grid">
                            <Button variant="danger" onClick={handleShowConfirmModal}>Clear all meals</Button>
                        </Col>
                    </Row>

                    <Row>
                        {/*Modify meals*/}
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleModify}>Modify meal</Button>
                        </Col>
                        <Col className="d-grid">
                            {/*Add diet*/}
                            <Button variant="primary" onClick={handleChooseDiet}
                                    style={{backgroundColor: '#5f27cd', borderColor: '#5f27cd'}}>
                                Choose diet
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Card>

            {/* Confirmation Modal */}
            <Modal show={showConfirmModal} onHide={handleCloseConfirmModal} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Clear All Meals</Modal.Title>
                </Modal.Header>
                <Modal.Body className="text-center">
                    <p>Are you sure you want to clear all meals for this day?</p>
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <Button variant="secondary" onClick={handleCloseConfirmModal}>Cancel</Button>
                        <Button variant="danger" onClick={handleClearAllMeals}>Clear All</Button>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default ViewMealForClient;
