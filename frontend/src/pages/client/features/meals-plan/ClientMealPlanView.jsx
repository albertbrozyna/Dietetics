import React, { useState } from 'react';
import MealCard from '../../../dietetic/meals-plan/MealCard.jsx';
import { Row, Card } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import dayjs from 'dayjs';

const allMeals = {
    breakfast: [
        'Omlet z warzywami', 'Jogurt z owocami', 'Owsianka z orzechami', 'Tosty z awokado', 'Placki bananowe', 'Jajka na miękko', 'Twarożek z rzodkiewką'
    ],
    lunch: [
        'Kurczak z ryżem', 'Makaron z pesto', 'Zupa pomidorowa', 'Sałatka Cezar', 'Risotto z grzybami', 'Tortilla z warzywami', 'Gulasz warzywny'
    ],
    dinner: [
        'Sałatka grecka', 'Pieczony łosoś', 'Warzywne leczo', 'Krem z brokułów', 'Pizza na kalafiorze', 'Kasza jaglana z warzywami', 'Kanapki z hummusem'
    ]
};

function seededRandom(seed) {
    let x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function getRandomIndex(array, seed, offset) {
    return Math.floor(seededRandom(seed + offset) * array.length);
}

const generateMealsForWeek = (startDate) => {
    const seed = parseInt(dayjs(startDate).format('YYYYMMDD'), 10);

    return Array.from({ length: 7 }, (_, i) => {
        const date = dayjs(startDate).add(i, 'day');

        const bIdx = getRandomIndex(allMeals.breakfast, seed, i * 10 + 1);
        const lIdx = getRandomIndex(allMeals.lunch, seed, i * 10 + 2);
        const dIdx = getRandomIndex(allMeals.dinner, seed, i * 10 + 3);

        return {
            day: date.format('dddd'),
            date: date.format('DD'),
            meals: [
                { time: '8:00 AM', name: 'Śniadanie', recipe: allMeals.breakfast[bIdx] },
                { time: '12:00 PM', name: 'Lunch', recipe: allMeals.lunch[lIdx] },
                { time: '6:00 PM', name: 'Kolacja', recipe: allMeals.dinner[dIdx] }
            ]
        };
    });
};

const ClientMealPlan = () => {
    const [weekOffset, setWeekOffset] = useState(0);
    const weekStart = dayjs('2025-01-20').add(weekOffset * 7, 'day');
    const meals = generateMealsForWeek(weekStart);

    return (
        <>
            <Card className="text-center my-4 py-3 shadow-sm" style={{ width: '400px', margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />
                    <ChevronLeft role="button" onClick={() => setWeekOffset(weekOffset - 1)} />
                    <span>
                        {weekStart.format('DD')} - {weekStart.add(6, 'day').format('DD MMMM YYYY')}
                    </span>
                    <ChevronRight role="button" onClick={() => setWeekOffset(weekOffset + 1)} />
                </Card.Body>
            </Card>

            <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                {meals.map((data, idx) => (
                    <MealCard key={idx} day={data.day} date={data.date} meals={data.meals} />
                ))}
                <MealCard isAddCard />
            </Row>
        </>
    );
};

export default ClientMealPlan;
