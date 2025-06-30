// React core imports
import React, { useEffect, useState, useRef } from 'react';

// Bootstrap layout components and icons
import { Row, Card, Button } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';

// React Router utilities
import { useNavigate, useLocation } from 'react-router-dom';

// Custom component for rendering individual meal cards
import MealCardCreateDiet from "./MealCardCreateDiet.jsx";

// This component handles the UI and logic for creating or editing a 14-day meal plan
const MealPlanCreateDiet = () => {
    const navigate = useNavigate();           // For navigation to other pages
    const location = useLocation();           // To access data passed from previous screen

    // Tracks which week (0, 1) the user is viewing. Each week = 7 days
    const [weekOffset, setWeekOffset] = useState(0);

    // Used to prevent multiple initializations of meal data in useEffect
    const hasInitialized = useRef(false);

    // Destructures the passed state: days (existing meal plan), and optionally full mealPlanData
    const { days = [], mealPlanData: initialMealPlanData } = location.state || {};

    console.log("Days")
    console.log(days)
    console.log("MealPlanData")
    console.log(initialMealPlanData)

    // State for the full meal plan (14 days, each with a label and list of meals)
    const [mealPlanData, setMealPlanData] = useState(() => {
        if (initialMealPlanData) {
            // If meal plan data is already passed in state, use it directly
            return initialMealPlanData;
        }
        
        // {
        // label:
        // Meals
        // }

        if (Array.isArray(days) && days.length > 0) {
            // If only `days` data is available (from backend or another form), map it to 14-day structure
            return Array.from({ length: 14 }).map((_, idx) => {
                const label = `Day ${idx + 1}`;
                const dayData = days.find(d => d.day === label);
                return {
                    label,
                    meals: dayData ? dayData.meals : [],
                };
            });
        }

        // Default fallback: initialize empty meal plan with 14 days
        return Array.from({ length: 14 }).map((_, idx) => ({
            label: `Day ${idx + 1}`,
            meals: [],
        }));
    });

    // Runs only once to merge any incoming `days` data into the existing structure
    useEffect(() => {
        if (hasInitialized.current || !Array.isArray(days)) return;

        setMealPlanData(prevData => {
            const updated = [...prevData];

            // Merge each incoming day's data into the existing structure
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

        hasInitialized.current = true; // Mark as initialized to prevent re-run
    }, [days]);

    // Calculate which days to show for the current "week" view (e.g., 1–7 or 8–14)
    const startOfWeek = 1 + weekOffset * 7;
    const endOfWeek = startOfWeek + 6;

    // Slice the 14-day meal plan to get just the current week
    const currentWeek = mealPlanData.slice(startOfWeek - 1, endOfWeek);

    // Save meal plan to localStorage and navigate back to the main diet screen
    const handleSave = () => {
        const mealsObject = mealPlanData.reduce((acc, { label, meals }) => {
            acc[label] = meals;
            return acc;
        }, {});

        // Save to local storage so it can be retrieved on another screen
        localStorage.setItem('mealsPerDay', JSON.stringify(mealsObject));
        console.log("Saved meal plan:", mealsObject);

        // Navigate to /addDiet, keeping the original state
        navigate('/addDiet', { state: location.state });
    };

    return (
        <>
            {/* Top card with week navigation and calendar icon */}
            <Card className="text-center mt-5 my-1 py-1 shadow-sm" style={{ margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />

                    {/* Left arrow to go to previous week */}
                    <ChevronLeft
                        role="button"
                        onClick={() => setWeekOffset(prev => Math.max(prev - 1, 0))}
                        style={{
                            opacity: weekOffset === 0 ? 0.3 : 1,
                            cursor: weekOffset === 0 ? 'not-allowed' : 'pointer',
                        }}
                    />

                    {/* Shows current week range (Day 1–7 or 8–14) */}
                    <span>
                        Day: {startOfWeek} - {endOfWeek}
                    </span>

                    {/* Right arrow to go to next week */}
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

            {/* Render current week’s meals as horizontally scrollable row of cards */}
            <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                {currentWeek.map((data, idx) => (
                    <MealCardCreateDiet
                        key={idx}
                        day={data.label}
                        meals={data.meals}
                    />
                ))}
            </Row>

            {/* Save button */}
            <div className="d-flex flex-row gap-3 my-3 shadow card" style={{ margin: 'auto' }}>
                <Button variant="outline-success" onClick={handleSave} style={{ width: '200px' }}>
                    Save
                </Button>
            </div>
        </>
    );
};

export default MealPlanCreateDiet;
