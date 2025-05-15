import React from 'react';
import '../pages/diets.css';

const PatternCard = ({ duration, name }) => {
    return (
        <div className="pattern-row">
            <div className="pattern-left">
                <div className="pattern-duration">{duration} day</div>
                <div className="pattern-name">{name}</div>
            </div>
            <button className="view-button" type="button">View pattern plan</button>
        </div>
    );
};

export default PatternCard;