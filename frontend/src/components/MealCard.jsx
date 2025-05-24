import React from 'react';
import { Card, Button } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const MealCard = ({ day, date, meals, isAddCard }) => {
    const navigate = useNavigate();

    const handleAdd = () => {
        navigate("/modifyDiet");
    };

    return (
        <Card className="text-center p-3 mx-2 shadow-sm" style={{ width: '200px', borderRadius: '16px', height: '500px'}}>
            <h5 className="mb-1">
                <span className="text-danger">{date}</span><br />
                <span className="text-success">{day}</span>
            </h5>
            <hr />
            {isAddCard ? (
                <Button variant="success" onClick={handleAdd}>Add</Button>
            ) : (
                meals.map((meal, idx) => (
                    <div key={idx} className="my-3">
                        <strong>{meal.time}</strong><br />
                        <div>{meal.name}</div>
                        <div className="text-success">{meal.recipe}</div>
                        {idx !== meals.length - 1 && <hr />}
                    </div>
                ))
            )}
        </Card>
    );
};

export default MealCard;
