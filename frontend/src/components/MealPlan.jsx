import React, { useEffect, useState } from 'react';
import MealCard from './MealCard';
import { Row, Card, Spinner } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import dayjs from 'dayjs';
import {DIET_API, RECIPE_API} from './../constans/config.js'
import axios from "axios";
const MealPlan = () => {
    const [weekOffset, setWeekOffset] = useState(0);
    const [mealPlanData, setMealPlanData] = useState([]);
    const [loading, setLoading] = useState(true);

    const dietApi = axios.create({
        baseURL: DIET_API,
        timeout: 5000
    });

    useEffect(() => {
        // Load client and dietitian id
        const clientId = JSON.parse(localStorage.getItem('selectedClient'));
        const dietitianId = JSON.parse(localStorage.getItem('user'));

        if (!dietitianId|| !clientId) {
            throw new Error("Please select a client first");
        }

        // Fetch meals
        const fetchMeals = async () => {
            try {
                const res =  await dietApi.get(`/meals-plan`,{
                    params:{
                        dietitianId: dietitianId,
                        clientId:clientId
                    }
                });
                const data = await res.data

                // Convert and sort date keys
                const sorted = Object.entries(data)
                    .map(([date, value]) => ({
                        date,
                        meals: Object.values(value.recipes || {})
                    }))
                    .sort((a, b) => new Date(a.date) - new Date(b.date));

                setMealPlanData(sorted);
            } catch (err) {
                console.error('Error fetching meal plan:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMeals();
    }, []);

    const startOfWeek = dayjs().add(weekOffset, 'week').startOf('week'); // Assuming Sunday as start
    const endOfWeek = startOfWeek.add(6, 'day');

    // Filter meals by current week
    const mealsThisWeek = mealPlanData.filter(entry => {
        const date = dayjs(entry.date);
        return date.isAfter(startOfWeek.subtract(1, 'day')) && date.isBefore(endOfWeek.add(1, 'day'));
    });

    return (
        <>
            <Card className="text-center my-4 py-3 shadow-sm" style={{ width: '400px', margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />
                    <ChevronLeft role="button" onClick={() => setWeekOffset(weekOffset - 1)} />
                    <span>
                        {startOfWeek.format('DD')} - {endOfWeek.format('DD MMMM YYYY')}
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
                    {mealsThisWeek.map((data, idx) => (
                        <MealCard
                            key={idx}
                            day={dayjs(data.date).format('dddd')}
                            date={dayjs(data.date).format('YYYY-MM-DD')}
                            meals={data.meals}
                        />
                    ))}
                    <MealCard isAddCard />
                </Row>
            )}
        </>
    );
};

export default MealPlan;
