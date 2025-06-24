import { Card, Form, Row, Col, Button } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import theme from "../constans/theme.js";
import colors from "../constans/colors.js";

const EditMealForm = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { day, date, meals } = location.state || {};

    console.log(meals)

    const handleSave = () => {
        navigate("/mealsPlan");
    };

    const handleAdd = () => {
        navigate("/mealsPlan");
    };

    const handlePattern = () => {
        navigate("/mealsPlan");
    };

    // Handle navigation to edit only for client
    const handleNavigateToRecipe = (meal) => {
        navigate(`/meals/edit-day/edit-recipe`, { state: { recipe: meal } });
    };

    return (
        <div>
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

            <Card className="p-5 shadow-sm col-6" style={{margin: 'auto'}} >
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
                        {/*Apply changes*/}
                        <Col className="d-grid">
                            <Button variant="success" className="" onClick={handleSave}>Save changes</Button>
                        </Col>
                        {/*Clear day*/}
                        <Col className="d-grid">
                            <Button variant="danger" className="">Clear all meals</Button>
                        </Col>
                    </Row>

                    <Row>
                        {/*Use diets button*/}
                        <Col className="d-grid">
                            <Button variant="success" className="" onClick={handleAdd}>Add meal</Button>
                        </Col>

                        {/*Use diets button*/}
                        <Col className="d-grid">
                            <Button variant="primary" className="" onClick={handlePattern}
                                    style={{backgroundColor: '#5f27cd', borderColor: '#5f27cd'}}>
                                Apply diet
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </Card>
        </div>
    );
};

export default EditMealForm;
