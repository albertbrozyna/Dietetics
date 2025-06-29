import React, { useEffect, useState } from 'react';
import { Row, Card, Button } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import { useNavigate, useLocation } from 'react-router-dom';
import MealCardCreateDiet from "./MealCardCreateDiet.jsx";

const MealPlanCreateDiet = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Inicjalizacja stanu tylko raz - z localStorage
    const [mealPlanData, setMealPlanData] = useState(() => {
        const storedMealsRaw = localStorage.getItem('mealsPerDay');
        let storedMeals = {};
        try {
            storedMeals = storedMealsRaw ? JSON.parse(storedMealsRaw) : {};
        } catch {
            storedMeals = {};
        }
        return Array.from({ length: 7 }).map((_, idx) => {
            const label = `Day ${idx + 1}`;
            return {
                label,
                meals: storedMeals[label] || [],
            };
        });
    });

    // Uaktualniamy stan tylko wtedy, gdy wracamy z innej strony z jednym dniem
    useEffect(() => {
        if (location.state && location.state.day && location.state.meals) {
            setMealPlanData(prev => {
                // Znajdź indeks dnia
                const index = prev.findIndex(d => d.label === location.state.day);
                if (index === -1) return prev;

                // Stwórz nową tablicę z podmienionym dniem
                const updated = [...prev];
                updated[index] = { label: location.state.day, meals: location.state.meals };
                return updated;
            });

            // Wyczyść location.state, żeby nie aktualizować znowu przy re-renderze (opcjonalne)
            navigate(location.pathname, { replace: true });
        }
    }, [location.state, navigate, location.pathname]);

    const [weekOffset, setWeekOffset] = useState(0);
    const startOfWeek = 1 + weekOffset * 7;
    const fullWeek = mealPlanData.slice(weekOffset * 7, weekOffset * 7 + 7);

    // Zapisywanie całego planu do localStorage
    const handleSave = () => {
        const mealsObject = mealPlanData.reduce((acc, { label, meals }) => {
            acc[label] = meals;
            return acc;
        }, {});
        localStorage.setItem('mealsPerDay', JSON.stringify(mealsObject));
        console.log("Saved meal plan:", mealsObject);
        navigate(-1);
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <>
            <Card className="text-center mt-5 my-1 py-1 shadow-sm" style={{ margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />
                    <ChevronLeft
                        role="button"
                        onClick={() => {
                            if (weekOffset > 0) setWeekOffset(weekOffset - 1);
                        }}
                        style={{
                            opacity: weekOffset === 0 ? 0.3 : 1,
                            cursor: weekOffset === 0 ? 'not-allowed' : 'pointer',
                        }}
                    />
                    <span>
                        Day: {startOfWeek} - {startOfWeek + 6}
                    </span>
                    <ChevronRight
                        role="button"
                        onClick={() => setWeekOffset(weekOffset + 1)}
                    />
                </Card.Body>
            </Card>

            <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                {fullWeek.map((data, idx) => (
                    <MealCardCreateDiet
                        key={idx}
                        day={data.label}
                        meals={data.meals}
                    />
                ))}
            </Row>

            <div className="d-flex flex-row gap-3 my-3 shadow card" style={{ margin: 'auto' }}>
                <Button variant="outline-danger" onClick={handleCancel} style={{ width: '100px' }}>
                    Cancel
                </Button>
                <Button variant="outline-success" onClick={handleSave} style={{ width: '100px' }}>
                    Save
                </Button>
            </div>
        </>
    );
};

export default MealPlanCreateDiet;
