import React from 'react';
import { Row, Col, Button } from 'react-bootstrap';

const PatternCard = ({ duration, name }) => {
    return (
        <Row className="align-items-center mb-3 border-bottom border-primary pb-2">
            <Col xs={4}>
                <div>{duration} day</div>
            </Col>
            <Col xs={5}>
                <strong>{name}</strong>
            </Col>
            <Col xs={3} className="text-end">
                <Button variant="outline-primary" size="sm">View pattern plan</Button>
            </Col>
        </Row>
    );
};

export default PatternCard;
