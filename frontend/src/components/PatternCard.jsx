import React from 'react';
import '../pages/diets.css';
import {useNavigate} from "react-router-dom";

const PatternCard = ({ duration, name }) => {
    const navigate = useNavigate();

    const handlePatternPlan = () => {
        navigate("/dietsModifyDiets");
    };

    return (
        <div className="pattern-row">
            <div className="pattern-left">
                <div className="pattern-duration">{duration} day</div>
                <div className="pattern-name">{name}</div>
            </div>
            <button className="view-button" type="button" onClick={handlePatternPlan}>View pattern plan</button>
        </div>
    );
};

export default PatternCard;