import {
    Card,
    Form,
    Row,
    Col,
    Button,
    Modal,
    InputGroup,
    FormControl,
    ListGroup,
    Spinner
} from 'react-bootstrap';
import {useNavigate, useLocation} from 'react-router-dom';
import theme from "../../../../constans/theme.js";
import colors from "../../../../constans/colors.js";
import axios from "axios";
import {DIET_API, RECIPE_API} from "../../../../constans/config.js";
import {useEffect, useState} from "react";

const AddMeal = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [dietitian, setDietitian] = useState(null);
    const [clientId, setClientId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const {day, date, meals: initialMeals = []} = location.state || {};

    const [meals, setMeals] = useState(
        initialMeals.map(m => ({ ...m, scheduledTime: m.scheduledTime || '' }))
    );
    console.log(meals)

    const recipeApi = axios.create({baseURL: RECIPE_API, timeout: 5000});
    const dietApi = axios.create({baseURL: DIET_API, timeout: 5000});

    useEffect(() => {
        const storedDietitian = JSON.parse(localStorage.getItem('user'));
        const storedClient = JSON.parse(localStorage.getItem('selectedClient'));

        if (!storedDietitian || !storedClient) {
            console.error('Please select a client first');
            return;
        }

        setDietitian(storedDietitian);
        setClientId(storedClient);
    }, []);

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;
        setLoading(true);
        setError(null);
        try {
            const resp = await recipeApi.get('/search', {params: {query: searchTerm}});
            setResults(resp.data || []);
        } catch (err) {
            console.error('Search error:', err);
            setError('Failed to fetch recipes');
        } finally {
            setLoading(false);
        }
    };

    const handleAddRecipe = (recipe) => {
        if (meals.find(m => m.id === recipe.id)) return;
        setMeals([...meals, {...recipe, scheduledTime: ''}]);
    };

    const handleTimeChange = (id, value) => {
        const updated = meals.map(meal =>
            meal.id === id ? {...meal, scheduledTime: value} : meal
        );
        setMeals(updated);
    };

    const handleSave = () => {
        const mealMap = meals.reduce((acc, meal) => {
            if (meal.scheduledTime) {
                acc[meal.scheduledTime] = meal;
            }
            return acc;
        }, {});

        dietApi
            .put('/update-day', mealMap, {
                params: {
                    dietitianId: dietitian.id,
                    clientId: clientId,
                    date: date
                },
                withCredentials: true
            })
            .then(() => navigate('/mealsPlan'))
            .catch(err => {
                console.error('Error saving meals:', err);
                alert('An error occurred while saving meals.');
            });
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

            <Card className="p-4 shadow-sm col-6" style={{margin: 'auto'}}>
                <h2 className="mb-4 text-center">Add Meals for {day} - {date}</h2>

                <InputGroup className="mb-3">
                    <FormControl
                        placeholder="Search recipes..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSearch()}
                    />
                    <Button variant="primary" onClick={handleSearch}>Search</Button>
                </InputGroup>

                {loading && <div className="text-center"><Spinner animation="border"/></div>}
                {error && <p className="text-danger text-center">{error}</p>}

                <ListGroup className="mb-4">
                    {results.map(rec => (
                        <ListGroup.Item key={rec.id} className="d-flex justify-content-between align-items-center">
                            <div>
                                <strong>{rec.name}</strong><br/>
                                <small>{rec.description || ''}</small>
                            </div>
                            <Button
                                variant={meals.find(m => m.id === rec.id) ? 'secondary' : 'success'}
                                size="sm"
                                disabled={!!meals.find(m => m.id === rec.id)}
                                onClick={() => handleAddRecipe(rec)}
                            >
                                {meals.find(m => m.id === rec.id) ? 'Added' : 'Add'}
                            </Button>
                        </ListGroup.Item>
                    ))}
                </ListGroup>

                <h5>Selected Meals:</h5>
                {meals.length === 0 ? (
                    <p>No meals selected yet.</p>
                ) : (
                    meals.map((meal) => (
                        <Card key={meal.id} className="mb-2">
                            <Card.Body>
                                <Row className="align-items-center">
                                    <Col md={4}><strong>{meal.name}</strong></Col>
                                    <Col md={4}>
                                        <FormControl
                                            type="time"
                                            value={meal.scheduledTime || ''}
                                            onChange={(e) => handleTimeChange(meal.id, e.target.value)}
                                        />
                                    </Col>
                                    <Col md={4} className="text-end">
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => setMeals(meals.filter(m => m.id !== meal.id))}
                                        >
                                            Remove
                                        </Button>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    ))
                )}

                <Row className="mt-4">
                    <Col className="d-grid">
                        <Button variant="success" onClick={handleSave}>Save Meals</Button>
                    </Col>
                    <Col className="d-grid">
                        <Button variant="secondary" onClick={() => navigate('/mealsPlan')}>Cancel</Button>
                    </Col>
                </Row>
            </Card>
        </div>
    );
};

export default AddMeal;
