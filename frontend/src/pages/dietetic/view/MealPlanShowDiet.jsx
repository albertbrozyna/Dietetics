import React, { useEffect, useState } from 'react';
import { Row, Card, Spinner } from 'react-bootstrap';
import { ChevronLeft, ChevronRight, Calendar } from 'react-bootstrap-icons';
import dayjs from 'dayjs';
import { DIET_API } from '../../../constans/config.js';
import axios from 'axios';
import ClientMealCard from "../../client/features/meals-plan/ClientMealCard.jsx";

const MealPlanShowDiet = () => {
    const [weekOffset, setWeekOffset] = useState(0);
    const [mealPlanData, setMealPlanData] = useState([]);
    const [loading, setLoading] = useState(true);

    const dietApi = axios.create({ baseURL: DIET_API, timeout: 5000 });

    useEffect(() => {
        const dietitian = JSON.parse(localStorage.getItem('user'));
        const clientId = JSON.parse(localStorage.getItem('selectedClient'));

        if (!dietitian || !clientId) {
            console.error("Please select a client first");
            setLoading(false);
            return;
        }

        const fetchMeals = async () => {
            try {
                const { data } = await dietApi.get(`/meals-plan`, {
                    params: { dietitianId: dietitian.id, clientId },
                    withCredentials: true
                });

                const formatted = Object.entries(data || {})
                    .map(([date, value]) => ({
                        date,
                        meals: Object.entries(value.recipes || {})
                            .sort(([a], [b]) => {
                                const [hA, mA] = a.split(':').map(Number);
                                const [hB, mB] = b.split(':').map(Number);
                                return hA !== hB ? hA - hB : mA - mB;
                            })
                            .map(([time, meal]) => ({ time, ...meal }))
                    }))
                    .sort((a, b) => new Date(a.date) - new Date(b.date));

                setMealPlanData(formatted);
            } catch (err) {
                console.error('Error fetching meal plan:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchMeals();
    }, []);

    const generateFullWeek = () => {
        if (mealPlanData.length === 0) return [];

        const daysPerPage = 7;
        const minDate = dayjs(mealPlanData[0].date);

        return Array.from({ length: daysPerPage }).map((_, idx) => {
            const dayIndex = weekOffset * daysPerPage + idx;
            const currentDate = minDate.add(dayIndex, 'day');
            const found = mealPlanData.find(entry => dayjs(entry.date).isSame(currentDate, 'day'));

            return {
                label: `Day ${dayIndex + 1}`,
                date: currentDate.format('YYYY-MM-DD'),
                meals: found ? found.meals : []
            };
        });
    };

    const fullWeek = generateFullWeek();

    return (
        <>
            <Card className="text-center mt-5 my-1 py-1 shadow-sm" style={{ margin: '0 auto' }}>
                <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                    <Calendar size={24} />
                    <ChevronLeft
                        role="button"
                        onClick={() => weekOffset > 0 && setWeekOffset(weekOffset - 1)}
                        style={{
                            opacity: weekOffset === 0 ? 0.3 : 1,
                            cursor: weekOffset === 0 ? 'not-allowed' : 'pointer'
                        }}
                    />
                    <span>
                        Day: {weekOffset * 7 + 1} - {weekOffset * 7 + 7}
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
                        <ClientMealCard
                            key={idx}
                            day={data.label}
                            date={null}
                            meals={data.meals}
                        />
                    ))}
                </Row>
            )}
        </>
    );
};

export default MealPlanShowDiet;
