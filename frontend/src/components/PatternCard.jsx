import React from 'react';
import '../pages/diets.css';
import {useNavigate} from "react-router-dom";

const PatternCard = ({ pattern }) => {
    const navigate = useNavigate();

    const handlePatternPlan = () => {
        navigate("/dietsModifyDiets", {
            state: {pattern}
        });
    };

    return (
        <div className="pattern-row">
            <div className="pattern-left">
                <div className="pattern-duration">{pattern.duration} day</div>
                <div className="pattern-name">{pattern.name}</div>
                <div className="pattern-description">{pattern.purpose}</div>
            </div>
            <button className="view-button" type="button" onClick={handlePatternPlan}>View pattern plan</button>
        </div>
    );
};

export default PatternCard;