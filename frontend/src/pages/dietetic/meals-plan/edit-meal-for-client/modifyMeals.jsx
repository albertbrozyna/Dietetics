import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';
import theme from '../../../../constans/theme.js';
import colors from '../../../../constans/colors.js';
import { DIET_API, RECIPE_API } from '../../../../constans/config.js';

const ModifyMeals = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [dietitian, setDietitian] = useState(null);
    const [clientId, setClientId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchError, setSearchError] = useState(null);
    const [formError, setFormError] = useState(null);

    const { day, date, meals: initialMeals = [] } = location.state || {};
    const [meals, setMeals] = useState(initialMeals.map(m => ({ ...m, scheduledTime: m.time || '' })));

    const recipeApi = axios.create({ baseURL: RECIPE_API, timeout: 5000 });
    const dietApi = axios.create({ baseURL: DIET_API, timeout: 5000 });

    useEffect(() => {
        const storedDietitian = JSON.parse(localStorage.getItem('user'));
        const storedClient = JSON.parse(localStorage.getItem('selectedClient'));
        if (storedDietitian && storedClient) {
            setDietitian(storedDietitian);
            setClientId(storedClient);
        } else {
            console.error('Dietitian or client info missing.');
        }
    }, []);

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;
        setLoading(true);
        setSearchError(null);
        try {
            const resp = await recipeApi.get('/search', { params: { query: searchTerm } });
            setResults(resp.data || []);
        } catch (err) {
            setSearchError('Failed to fetch recipes.');
        } finally {
            setLoading(false);
        }
    };

    const handleAddRecipe = (recipe) => {
        if (!meals.find(m => m.recipeId === recipe.recipeId)) {
            setMeals([...meals, { ...recipe, scheduledTime: '' }]);
        }
    };

    const handleTimeChange = (id, value) => {
        setMeals(meals.map(meal => meal.recipeId === id ? { ...meal, scheduledTime: value } : meal));
    };

    const handleSave = async () => {
        setFormError(null);

        if (meals.length === 0) {
            setFormError('Please add at least one meal.');
            return;
        }

        const missingTimes = meals.filter(meal => !meal.scheduledTime);
        if (missingTimes.length > 0) {
            setFormError('Please set a time for each meal.');
            return;
        }

        const mealMap = meals.reduce((acc, meal) => {
            const { scheduledTime, ...rest } = meal;
            acc[scheduledTime] = rest;
            return acc;
        }, {});

        try {
            await dietApi.put('/update-day', mealMap, {
                params: {
                    dietitianId: dietitian.id,
                    clientId,
                    date
                },
                withCredentials: true
            });
            navigate('/mealsPlan');
        } catch (err) {
            setFormError('An error occurred while saving meals.');
            console.error(err);
        }
    };

    return (
    <div className="d-flex justify-content-center mt-5">
        <div style={{ padding: '2rem', fontFamily: theme.fonts.body }} className="bg-white w-75">
            <h1 style={{
                fontSize: '64px',
                textAlign: 'center',
                color: colors.primary_red
            }}>
                Dietitian<span style={{ color: colors.primary_green }}>+</span>
            </h1>

            <h2 style={{ textAlign: 'center', marginBottom: '1rem' }}>
                Add Meals for {day} - {date}
            </h2>

            <div style={{ maxWidth: '600px', margin: '0 auto', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                        type="text"
                        placeholder="Search recipes..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSearch()}
                        style={{ flex: 1, padding: '0.5rem', fontSize: '1rem' }}
                    />
                    <button onClick={handleSearch} style={{ padding: '0.5rem 1rem' }}>
                        Search
                    </button>
                </div>

                {loading && <p style={{ textAlign: 'center' }}>Loading...</p>}
                {searchError && <p style={{ color: 'red', textAlign: 'center' }}>{searchError}</p>}

                {results.map(rec => (
                    <div key={rec.recipeId} style={{
                        border: '1px solid #ccc',
                        padding: '1rem',
                        marginTop: '1rem',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <div>
                            <strong>{rec.name}</strong><br />
                            <small>{rec.description || ''}</small>
                        </div>
                        <button
                            onClick={() => handleAddRecipe(rec)}
                            disabled={!!meals.find(m => m.recipeId === rec.recipeId)}
                        >
                            {meals.find(m => m.recipeId === rec.recipeId) ? 'Added' : 'Add'}
                        </button>
                    </div>
                ))}
            </div>

            <h3 style={{ textAlign: 'center' }}>Selected Meals</h3>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                {meals.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>No meals selected yet.</p>
                ) : (
                    meals.map(meal => {
                        const imageSrc = meal.imageUrl
                            ? meal.imageUrl
                            : meal.imageData
                                ? `data:image/jpeg;base64,${meal.imageData}`
                                : null;

                        return (
                            <div key={meal.recipeId} style={{
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                padding: '1rem',
                                marginBottom: '1rem'
                            }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    {imageSrc && (
                                        <img src={imageSrc} alt={meal.name}
                                             style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                                    )}
                                    <div style={{ flex: 1 }}>
                                        <h4>{meal.name}</h4>
                                        <p><strong>Type:</strong> {meal.mealType}</p>
                                        <p><strong>Kcal:</strong> {meal.totalKcal}, <strong>Protein:</strong> {meal.totalProtein}g, <strong>Carbs:</strong> {meal.totalCarbs}g, <strong>Fats:</strong> {meal.totalFats}g</p>
                                        <p><strong>Preparation:</strong> {meal.preparationSteps?.slice(0, 100)}...</p>
                                    </div>
                                    <div>
                                        <label>Time:</label><br />
                                        <input
                                            type="time"
                                            value={meal.scheduledTime}
                                            onChange={(e) => handleTimeChange(meal.recipeId, e.target.value)}
                                        />
                                        <br />
                                        <button
                                            onClick={() => setMeals(meals.filter(m => m.recipeId !== meal.recipeId))}
                                            style={{ marginTop: '0.5rem', color: 'red' }}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}

                {formError && (
                    <p style={{
                        color: 'red',
                        textAlign: 'center',
                        fontWeight: 'bold',
                        marginTop: '1rem'
                    }}>
                        {formError}
                    </p>
                )}

                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
                    <button
                        onClick={handleSave}
                        style={{ padding: '0.75rem 2rem', backgroundColor: 'green', color: 'white', fontWeight: 'bold', borderRadius: '6px' }}
                    >
                        Save Meals
                    </button>
                    <button
                        onClick={() => navigate('/mealsPlan')}
                        style={{ padding: '0.75rem 2rem', backgroundColor: '#ccc', borderRadius: '6px' }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    </div>
    );
};

export default ModifyMeals;
