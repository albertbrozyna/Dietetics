import React from 'react';
import MealCard from './MealCard';
import { Row } from 'react-bootstrap';

const dummyMeals = [
    {
        day: 'Tuesday',
        date: '21',
        meals: [
            { time: '8:00 AM', name: 'Breakfast', recipe: 'Przepis1 z jajkami' },
            { time: '11:00 AM', name: 'Mid-morning snack', recipe: 'Przepis1 z batonikiem jakimś tam' },
        ]
    },
    {
        day: 'Tuesday',
        date: '22',
        meals: [
            { time: '8:00 AM', name: 'Breakfast', recipe: 'Przepis1 z jajkami' },
            { time: '11:00 AM', name: 'Mid-morning snack', recipe: 'Przepis1 z batonikiem jakimś tam' },
        ]
    },
    {
        day: 'Tuesday',
        date: '23',
        meals: [
            { time: '8:00 AM', name: 'Breakfast', recipe: 'Przepis1 z jajkami' },
            { time: '11:00 AM', name: 'Mid-morning snack', recipe: 'Przepis1 z batonikiem jakimś tam' },
        ]
    },
];

const MealPlan = () => {
    return (
        <Row className="justify-content-center flex-nowrap overflow-auto px-4">
            {dummyMeals.map((data, idx) => (
                <MealCard key={idx} day={data.day} date={data.date} meals={data.meals} />
            ))}
            <MealCard day="Tuesday" date="24" isAddCard />
        </Row>
    );
};

export default MealPlan;
