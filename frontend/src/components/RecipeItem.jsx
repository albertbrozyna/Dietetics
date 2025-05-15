import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';

const RecipeItem = ({ title }) => {
    return (
        <Card className="p-3 my-2 border rounded-pill">
            <Row className="align-items-center">
                <Col><strong>{title}</strong></Col>
                <Col xs="auto">
                    <Button variant="success">View</Button>
                </Col>
            </Row>
        </Card>
    );
};

export default RecipeItem;
