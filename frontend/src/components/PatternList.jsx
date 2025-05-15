import React from 'react';
import '../pages/diets.css';
import PatternCard from './PatternCard';

const patterns = [
    { duration: 1, name: 'CalBurns diet' },
    { duration: 3, name: 'CalBurns diet' },
    { duration: 7, name: 'CalBurns diet' },
    { duration: 1, name: 'CalBurns diet' },
    { duration: 3, name: 'CalBurns diet' },
    { duration: 7, name: 'CalBurns diet' },
    { duration: 1, name: 'CalBurns diet' },
    { duration: 3, name: 'CalBurns diet' },
    { duration: 7, name: 'CalBurns diet' },
];

const PatternList = () => {
    return (
        <div className="right-centered-card">
            <div className="pattern-header">
                <h3 className="card-title">
                    Diets <span>and patterns:</span>
                </h3>
                <div className="custom-line"></div>
            </div>

            <div className="pattern-list-scrollable">
                {patterns.map((pattern, idx) => (
                    <PatternCard key={idx} duration={pattern.duration} name={pattern.name}/>
                ))}
            </div>

            <button className="add-pattern-button" type="button">Add pattern</button>
        </div>
    );
};

export default PatternList;
