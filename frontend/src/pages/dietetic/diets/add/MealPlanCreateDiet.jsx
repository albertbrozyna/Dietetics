import React, { useEffect, useState } from 'react';
import { Row, Card, Spinner, Button } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import { useNavigate, useLocation } from 'react-router-dom';
import MealCardCreateDiet from "./MealCardCreateDiet.jsx";

const MealPlanCreateDiet = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [weekOffset, setWeekOffset] = useState(0);
    const [mealPlanData, setMealPlanData] = useState(() => {
        // Przy inicjalizacji próbuj wczytać z localStorage, jeśli są dane
        const storedMeals = JSON.parse(localStorage.getItem('mealsPerDay'));
        if (storedMeals) {
            // Zamień obiekt {day: meals} na tablicę [{label, meals}, ...] dla 7 dni
            // Jeśli klucze to np. "Day 1", "Day 2", itd.
            return Array.from({ length: 7 }).map((_, idx) => {
                const label = `Day ${idx + 1}`;
                return {
                    label,
                    meals: storedMeals[label] || [],
                };
            });
        }
        // Domyślne puste dane jeśli brak w localStorage
        return Array.from({ length: 7 }).map((_, idx) => ({
            label: `Day ${idx + 1}`,
            meals: [],
        }));
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (location.state && location.state.day && location.state.meals) {
            setMealPlanData(prev =>
                prev.map(entry =>
                    entry.label === location.state.day
                        ? { ...entry, meals: location.state.meals }
                        : entry
                )
            );
        }
    }, [location.state]);

    const startOfWeek = 1 + weekOffset * 7;

    // Wyświetlane 7 dni (uwaga: tu możesz rozwinąć logikę, jeśli masz więcej niż 7 dni)
    const fullWeek = mealPlanData.slice(weekOffset * 7, weekOffset * 7 + 7);

    const handleSave = () => {
        // Zamień tablicę na obiekt { label: meals }
        const mealsObject = mealPlanData.reduce((acc, { label, meals }) => {
            acc[label] = meals;
            return acc;
        }, {});

        localStorage.setItem('mealsPerDay', JSON.stringify(mealsObject));
        console.log("Saved meal plan:", mealsObject);

        navigate(-1);
    };

    const handleCancel = () => {
        console.log("Cancelled");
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

            {loading ? (
                <div className="text-center my-5">
                    <Spinner animation="border" />
                </div>
            ) : (
                <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                    {fullWeek.map((data, idx) => (
                        <MealCardCreateDiet
                            key={idx}
                            day={data.label}
                            meals={data.meals}
                        />
                    ))}
                </Row>
            )}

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
