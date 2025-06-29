import {Card, Form, Row, Col, Button, Modal} from 'react-bootstrap';
import {useNavigate, useLocation} from 'react-router-dom';
import theme from "../../../../constans/theme.js";
import colors from "../../../../constans/colors.js";
import {DIET_API} from "../../../../constans/config.js";
import {useEffect, useState} from "react";

const ModifyMealForClient = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dietitian, setDietitian] = useState(null);
    const [clientId, setClientId] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    // Fetched from state
    const {days = [], day = null} = location.state || {};

    console.log("STATE: ", location.state)

    const [meals, setMeals] = useState([]);

    useEffect(() => {
        const dietitian = JSON.parse(localStorage.getItem('user'));
        const clientId = JSON.parse(localStorage.getItem('selectedClient'));

        if (!dietitian || !clientId) {
            console.error("Please select a client first");
            return;
        }

        setDietitian(dietitian);
        setClientId(clientId);
    }, []);

    // Get data from location state
    useEffect(() => {
        const { day, days } = location.state || {};

        if (day && Array.isArray(days)) {
            const foundDay = days.find(d => d.day === day);
            if (foundDay && Array.isArray(foundDay.meals)) {
                setMeals(foundDay.meals);
            }
        }
    }, [location.state?.day, location.state?.days]);

    const handleSave = () => {
        const updatedDays = [...days];
        const existingIndex = updatedDays.findIndex(d => d.day === day);

        if (existingIndex !== -1) {
            updatedDays[existingIndex] = { day, meals };
        } else {
            updatedDays.push({ day, meals });
        }

        navigate("/diets/new-plan", {
            state: {
                days: updatedDays,
                day: day
            }
        });
    };


    const handleModify = () => {
        navigate("/diets/view-day/modify-meal", {
            state: {days: days, day: day}
        });
    };

    const handleShowConfirmModal = () => setShowConfirmModal(true);
    const handleCloseConfirmModal = () => setShowConfirmModal(false);

    const handleClearAllMeals = () => {
        setShowConfirmModal(false);
        setMeals([]);
    };


    const handleNavigateToRecipe = (meal) => {
        navigate(`/meals/view-day/view-recipe`, {
            state: {
                recipe: meal,
                days,
                currentDay: day,
                currentMeals: meals
            }
        });
    };

    const handleClose = () => {
        navigate("/diets/new-plan", {state: {days, currentDay: day, currentMeals: meals}});
    };

    return (
        <div className="d-flex flex-column align-items-center min-vh-100 py-4">
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                fontFamily: theme.fonts.body,
            }}>
                Dietitian<span style={{color: colors.primary_green}}>+</span>
            </h1>

            <Card className="shadow-sm w-100" style={{maxWidth: '800px', position: 'relative'}}>
                <Button
                    variant="outline-secondary"
                    size="sm"
                    style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        zIndex: 10
                    }}
                    onClick={handleClose}
                >
                    X
                </Button>

                <Form className="">
                    <div className="text-center">
                        <h2 className="mb-4">Meals for - {day}</h2>

                        {meals && meals.length > 0 ? (
                            meals.map((meal, index) => (
                                <Card key={index} className="mb-4 shadow-sm mx-auto p-0"
                                      style={{maxWidth: '600px', cursor: "pointer"}}
                                      onClick={() => handleNavigateToRecipe(meal)}>
                                    <Card.Body className="mt-0 mb-0 pt-0">
                                        <h3 style={{fontSize: '24px'}} className="mt-3">
                                            <strong>Time:</strong> {meal.time}
                                        </h3>
                                        <h4 className="text-success mb-1 mt-0">
                                            <strong>{meal.name}</strong>
                                        </h4>
                                        <h5 style={{fontSize: '18px'}} className="mt-2">
                                            <strong>Type:</strong> {meal.mealType}
                                        </h5>

                                        <Row>
                                            <Col><strong>Calories:</strong></Col>
                                            <Col><strong>Protein:</strong></Col>
                                            <Col><strong>Fats:</strong></Col>
                                            <Col><strong>Carbs:</strong></Col>
                                        </Row>

                                        <Row>
                                            <Col>{meal.totalKcal.toFixed(2)} kcal</Col>
                                            <Col>{meal.totalProtein.toFixed(2)} g</Col>
                                            <Col>{meal.totalFats.toFixed(2)} g</Col>
                                            <Col>{meal.totalCarbs.toFixed(2)} g</Col>
                                        </Row>
                                    </Card.Body>
                                </Card>
                            ))
                        ) : (
                            <p>No meals planned.</p>
                        )}
                    </div>

                    <Row className="mb-3">
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleModify}>Edit meals</Button>
                        </Col>
                        <Col className="d-grid">
                            <Button variant="danger" onClick={handleShowConfirmModal}>Clear all meals</Button>
                        </Col>
                    </Row>

                    <Row>
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleSave}>Save</Button>
                        </Col>
                    </Row>
                </Form>
            </Card>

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

export default ModifyMealForClient;
