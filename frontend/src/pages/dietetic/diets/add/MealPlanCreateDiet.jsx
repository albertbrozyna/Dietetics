import React, { useEffect, useState, useRef } from 'react';
import { Row, Card, Button } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import { useNavigate, useLocation } from 'react-router-dom';
import MealCardCreateDiet from "./MealCardCreateDiet.jsx";

const MealPlanCreateDiet = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [weekOffset, setWeekOffset] = useState(0);
    const hasInitialized = useRef(false);

    const { days = [], mealPlanData: initialMealPlanData } = location.state || {};

    const [mealPlanData, setMealPlanData] = useState(() => {
        if (initialMealPlanData) {
            return initialMealPlanData;
        }

        if (Array.isArray(days) && days.length > 0) {
            return Array.from({ length: 14 }).map((_, idx) => {
                const label = `Day ${idx + 1}`;
                const dayData = days.find(d => d.day === label);
                return {
                    label,
                    meals: dayData ? dayData.meals : [],
                };
            });
        }

        return Array.from({ length: 14 }).map((_, idx) => ({
            label: `Day ${idx + 1}`,
            meals: [],
        }));
    });


    useEffect(() => {
        if (hasInitialized.current || !Array.isArray(days)) return;

        setMealPlanData(prevData => {
            const updated = [...prevData];

            days.forEach(({ day: incomingDay, meals }) => {
                const index = updated.findIndex(d => d.label === incomingDay);
                if (index !== -1) {
                    updated[index] = { ...updated[index], meals };
                } else {
                    updated.push({ label: incomingDay, meals });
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

        navigate('/addDiet', { state: location.state });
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
                <Button variant="outline-success" onClick={handleSave} style={{ width: '200px' }}>
                    Save
                </Button>
            </div>
        </>
    );
};

export default MealPlanCreateDiet;
