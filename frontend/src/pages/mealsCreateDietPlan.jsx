import React, {useEffect} from 'react';
import './mealsPlan.css';
import TopNavbar from '../components/Navbar';
import MealPlan from '../components/MealPlan';
import MealPlanCreateDiet from "../components/MealPlanCreateDiet.jsx";

function MealsCreateDietPlan() {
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
                    <MealPlanCreateDiet />
                </div>
            </div>
        </>
    );
}

export default MealsCreateDietPlan;
