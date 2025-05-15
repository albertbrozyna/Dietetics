import React from 'react';
import { Card, Button } from 'react-bootstrap';
import PatternCard from './PatternCard';

const patterns = [
    { duration: 1, name: 'CalBurns diet' },
    { duration: 3, name: 'CalBurns diet' },
    { duration: 7, name: 'CalBurns diet' },
];

const PatternList = () => {
    return (
        <Card className="p-4 shadow-sm text-center">
            <h3 className="text-success">Diets <span className="text-primary">and patterns:</span></h3>
            <hr className="border-primary" />
            {patterns.map((pattern, idx) => (
                <PatternCard key={idx} duration={pattern.duration} name={pattern.name} />
            ))}
            <Button variant="primary" className="mt-4">Add pattern</Button>
        </Card>
    );
};

export default PatternList;
