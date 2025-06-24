import React from 'react';
import { Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import colors from '../constans/colors.js';
import theme from '../constans/theme.js';

const MealCard = ({ day, date, meals = [] }) => {
    const navigate = useNavigate();

    console.log("Day ",meals )

    const handleAdd = () => {
        navigate('/add-meal');
    };

    return (
        <Card
            className="text-center p-3 mx-2 shadow-sm d-flex flex-column justify-content-between"
            style={{ width: '220px', borderRadius: '16px', height: '520px' }}
        >
            <div>
                <h5 className="mb-1">
                    <span style={{ color: colors.primary_red, fontStyle: theme.fonts.heading }}>{date}</span>
                    <br />
                    <span style={{ color: colors.primary_green, fontStyle: theme.fonts.heading }}>{day}</span>
                </h5>
                <hr />
                {meals.length === 0 ? (
                    <div style={{ color: '#aaa', fontStyle: theme.fonts.body, marginTop: '2rem' }}>
                        No meals planned for this day.
                    </div>
                ) : (
                    Object.entries(meals).map(([key, meal]) => (
                            <div key={key} className="my-3">
                                <strong style={{fontStyle: theme.fonts.body}}>{key}</strong><br />
                                <div style={{fontStyle: theme.fonts.body}}>{meal.name}</div>
                                <div style={{color: colors.primary_green, fontStyle: theme.fonts.body}}>{meal.mealType}</div>
                                {key !== Object.keys(meals).slice(-1)[0] && <hr />}
                            </div>
                        ))
                )}
            </div>
        </Card>
    );
};

export default MealCard;
