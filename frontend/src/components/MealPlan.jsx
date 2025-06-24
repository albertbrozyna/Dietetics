import React, { useEffect, useState } from 'react';
import MealCard from './MealCard';
import { Row, Card, Spinner } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import dayjs from 'dayjs';
import { DIET_API } from './../constans/config.js';
import axios from 'axios';

const MealPlan = () => {
    const [weekOffset, setWeekOffset] = useState(0);
    const [mealPlanData, setMealPlanData] = useState([]);
    const [loading, setLoading] = useState(true);

    const dietApi = axios.create({
        baseURL: DIET_API,
        timeout: 5000
    });

    useEffect(() => {
        const dietitian = JSON.parse(localStorage.getItem('user'));
        const clientId = JSON.parse(localStorage.getItem('selectedClient'));

        if (!dietitian || !clientId) {
            console.error("Please select a client first");
            setLoading(false);
            return;
        }

        const dietitianId = dietitian.id;

        const fetchMeals = async () => {
            try {
                const res = await dietApi.get(`/meals-plan`, {
                    params: {
                        dietitianId,
                        clientId
                    },
                    withCredentials:true
                });


                const data = res.data;

                console.log(data)

                const formatted = Object.entries(data).map(([date, value]) => ({
                    date,
                    meals: value.recipes || {}
                }));

                setMealPlanData(formatted);
            } catch (err) {
                console.error('Error fetching meal plan:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMeals();
    }, []);

    const startOfWeek = dayjs().add(weekOffset, 'week').startOf('week');

    // Generate full 7-day week with empty meals as default
    const fullWeek = Array.from({ length: 7 }).map((_, idx) => {
        const date = startOfWeek.add(idx, 'day');
        const found = mealPlanData.find(entry => dayjs(entry.date).isSame(date, 'day'));

        return {
            date: date.format('YYYY-MM-DD'),
            day: date.format('dddd'),
            meals: found ? found.meals : []
        };
    });



    return (
        <>
            <Card className="text-center my-4 py-3 shadow-sm" style={{ width: '400px', margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />
                    <ChevronLeft role="button" onClick={() => setWeekOffset(weekOffset - 1)} />
                    <span>
                        {startOfWeek.format('DD')} - {startOfWeek.add(6, 'day').format('DD MMMM YYYY')}
                    </span>
                    <ChevronRight role="button" onClick={() => setWeekOffset(weekOffset + 1)} />
                </Card.Body>
            </Card>

            {loading ? (
                <div className="text-center my-5">
                    <Spinner animation="border" />
                </div>
            ) : (
                <Row className="justify-content-center flex-nowrap overflow-auto px-4">
                    {fullWeek.map((data, idx) => (
                        <MealCard
                            key={idx}
                            day={data.day}
                            date={data.date}
                            meals={data.meals}
                        />
                    ))}
                </Row>
            )}
        </>
    );
};

export default MealPlan;
