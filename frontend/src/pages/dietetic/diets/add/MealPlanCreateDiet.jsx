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

    // Passed pattern, pattern is full diet structure
    const { pattern } = location.state || {};

    // Function to convert normal days into days with label "Day1" itd
    const transformToMealPlanData = (rawDays) => {
        return Array.from({ length: 14 }).map((_, index) => {
            const label = `Day ${index + 1}`;

            const dayObj = rawDays[index]; // może być undefined
            const recipes = dayObj?.recipes || {}; // bezpieczne odczytanie recipes

            const meals = Object.entries(recipes).map(([time, recipe]) => ({
                time,
                ...recipe
            }));

            return {
                label,
                meals
            };
        });
    };

    // State for the full meal plan (14 days, each with a label and list of meals)
    const [mealPlanData, setMealPlanData] = useState(() => {
        // Check if there are days and is array
        if (pattern?.days && Array.isArray(pattern.days)) {
            return transformToMealPlanData(pattern.days);
        }

        // Default fallback: initialize empty meal plan with 14 days
        return Array.from({ length: 14 }).map((_, idx) => ({
            label: `Day ${idx + 1}`,
            meals: [],
        }));
    });

    // Calculate which days to show for the current "week" view (e.g., 1–7 or 8–14)
    const startOfWeek = 1 + weekOffset * 7;
    const endOfWeek = startOfWeek + 6;

    // Slice the 14-day meal plan to get just the current week
    const currentWeek = mealPlanData.slice(startOfWeek - 1, endOfWeek);

    // Save meal plan to localStorage and navigate back to the main diet screen
    const handleSave = () => {

        navigate('/dietsModifyDiets',{
            state:{}
        })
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
