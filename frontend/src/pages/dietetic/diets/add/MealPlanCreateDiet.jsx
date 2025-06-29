import React, { useEffect, useState, useRef } from 'react';
import { Row, Card, Button } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import { useNavigate, useLocation } from 'react-router-dom';
import MealCardCreateDiet from "./MealCardCreateDiet.jsx";

const MealPlanCreateDiet = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const { days = [] } = location.state || {};
    const [weekOffset, setWeekOffset] = useState(0);
    const hasInitialized = useRef(false);

    const [mealPlanData, setMealPlanData] = useState(() => {
        // Initial load: localStorage
        const stored = localStorage.getItem('mealsPerDay');
        try {
            const parsed = stored ? JSON.parse(stored) : {};
            return Array.from({ length: 14 }).map((_, idx) => {
                const label = `Day ${idx + 1}`;
                return {
                    label,
                    meals: parsed[label] || [],
                };
            });
        } catch {
            return Array.from({ length: 14 }).map((_, idx) => ({
                label: `Day ${idx + 1}`,
                meals: [],
            }));
        }
    });

    useEffect(() => {
        // Only run this effect once when component mounts
        if (hasInitialized.current || !Array.isArray(days)) return;

        setMealPlanData(prevData => {
            const updated = [...prevData];

            days.forEach(({ day, meals }) => {
                const index = updated.findIndex(d => d.label === day);
                if (index !== -1) {
                    updated[index] = { ...updated[index], meals };
                } else {
                    updated.push({ label: day, meals });
                }
            });

            return updated;
        });

        hasInitialized.current = true;
    }, [days]);

    const startOfWeek = 1 + weekOffset * 7;
    const endOfWeek = startOfWeek + 6;

    const currentWeek = mealPlanData.slice(startOfWeek - 1, endOfWeek);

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
                        onClick={() => setWeekOffset(prev => Math.max(prev - 1, 0))}
                        style={{
                            opacity: weekOffset === 0 ? 0.3 : 1,
                            cursor: weekOffset === 0 ? 'not-allowed' : 'pointer',
                        }}
                    />
                    <span>
                        Day: {startOfWeek} - {endOfWeek}
                    </span>
                    <ChevronRight
                        role="button"
                        onClick={() => {
                            const maxIndex = Math.floor((mealPlanData.length - 1) / 7);
                            if (weekOffset < maxIndex) {
                                setWeekOffset(prev => prev + 1);
                            }
                        }}
                    />
                </Card.Body>
            </Card>

            <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                {currentWeek.map((data, idx) => (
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
