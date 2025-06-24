import React from 'react';
import {Button, Card} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import colors from '../constans/colors.js';
import theme from '../constans/theme.js';
import dayjs from 'dayjs';


const MealCard = ({day, date, meals = []}) => {
    const navigate = useNavigate();
    const isToday = dayjs().isSame(dayjs(date), 'day');

    console.log(meals)

    const handleAdd = () => {
        navigate('/meals/edit-day',{
            state:{day,date,meals}
        });
    };

    return (
        <Card
            className="text-center p-2 mx-2 shadow-sm d-flex flex-column justify-content-between"
            style={{
                width: '220px',
                borderRadius: '16px',
                height: '520px',
                border: isToday ? `2px solid ${colors.primary_green}` : '2px solid #dee2e6'
        }}
        >
            <div>
                <h5 className="mb-1">
                    <span style={{color: colors.primary_red, fontStyle: theme.fonts.heading}}>{date}</span>
                    <br/>
                    <span style={{color: colors.primary_green, fontStyle: theme.fonts.heading}}>{day}</span>
                </h5>
                <hr/>
                {meals.length === 0 ? (
                    <div style={{color: '#aaa', fontStyle: theme.fonts.body, marginTop: '2rem'}}>
                        No meals planned for this day.
                    </div>
                ) : (
                    meals.map((meal, idx) => (
                        <div key={idx} className="my-3">
                            <strong style={{fontStyle: theme.fonts.body}}>{meal.time}</strong><br/>
                            <div style={{fontStyle: theme.fonts.body}}>{meal.name}</div>
                            <div
                                style={{color: colors.primary_green, fontStyle: theme.fonts.body}}>{meal.mealType}</div>
                            {idx !== meals.length - 1 && <hr />}
                        </div>
                    ))
                )}
                <Button onClick={handleAdd} variant="success" className={"w-75"}>
                    Edit
                </Button>


            </div>
        </Card>
    );
};

export default MealCard;
