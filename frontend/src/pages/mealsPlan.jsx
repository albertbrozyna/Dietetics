import React from 'react';
import './mealsPlan.css';
import TopNavbar from '../components/Navbar';
import DateRangePicker from '../components/DateRangePicker';
import MealPlan from '../components/MealPlan';

function MealsPlan() {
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
