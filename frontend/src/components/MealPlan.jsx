import React, { useState } from 'react';
import MealCard from './MealCard';
import { Row, Card } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import dayjs from 'dayjs';



const MealPlan = () => {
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
                {/*Meal card */}
                {meals.map((data, idx) => (
                    <MealCard key={idx} day={data.day} date={data.date} meals={data.meals} />
                ))}
                <MealCard isAddCard />
            </Row>
        </>
    );
};

export default MealPlan;
