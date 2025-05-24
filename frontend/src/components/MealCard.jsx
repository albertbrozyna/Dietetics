import React from 'react';
import { Card, Button } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";
import colors from "../constans/colors.js";
import theme from "../constans/theme.js";

const MealCard = ({ day, date, meals, isAddCard }) => {
    const navigate = useNavigate();

    const handleAdd = () => {
        navigate("/modifyDiet");
    };

    return (
        <Card className="text-center p-3 mx-2 shadow-sm" style={{ width: '200px', borderRadius: '16px', height: '500px'}}>
            <h5 className="mb-1">
                <span className="" style={{color: colors.primary_red, fontStyle: theme.fonts.heading}}>{date}</span><br />
                <span className="" style={{color: colors.primary_green, fontStyle: theme.fonts.heading}}>{day}</span>
            </h5>
            <hr />
            {isAddCard ? (
                <Button variant="success" style={{fontStyle: theme.fonts.body}} onClick={handleAdd}>Add</Button>
            ) : (
                meals.map((meal, idx) => (
                    <div key={idx} className="my-3">
                        <strong style={{fontStyle: theme.fonts.body}}>{meal.time}</strong><br />
                        <div style={{fontStyle: theme.fonts.body}}>{meal.name}</div>
                        <div className="" style={{color: colors.primary_green, fontStyle: theme.fonts.body}}>{meal.recipe}</div>
                        {idx !== meals.length - 1 && <hr />}
                    </div>
                ))
            )}
        </Card>
    );
};

export default MealCard;
