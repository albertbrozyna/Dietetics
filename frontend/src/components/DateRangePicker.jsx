import React from 'react';
import { Card } from 'react-bootstrap';
import { Calendar } from 'react-bootstrap-icons';

const DateRangePicker = () => {
    return (
        <Card className="text-center my-4 py-3 shadow-sm">
            <Card.Body className="d-flex justify-content-center align-items-center gap-3">
                <Calendar size={24} />
                <span>21 - 24 January 2025</span>
            </Card.Body>
        </Card>
    );
};

export default DateRangePicker;
