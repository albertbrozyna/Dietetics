import React, {useEffect} from 'react';
import './mealsPlan.css';
import TopNavbar from '../components/Navbar';
import DateRangePicker from '../components/DateRangePicker';
import MealPlan from '../components/MealPlan';

function MealsPlan() {
    useEffect(() => {
        document.body.classList.add('meals-plan-bg');

        return () => {
            document.body.classList.remove('meals-plan-bg');
        };
    }, []);

    return (
        <>
            <TopNavbar />
            <div className="meals-plan-wrapper">
                <div className="meals-plan-content">
                    <DateRangePicker />
                    <MealPlan />
                </div>
            </div>
        </>
    );
}

export default MealsPlan;
