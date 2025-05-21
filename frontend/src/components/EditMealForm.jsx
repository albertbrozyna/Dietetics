import React, { useState } from 'react';
import { Card, Form, Row, Col, Button } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const EditMealForm = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        hour: '10:00',
        name: 'Morning snack',
        excluded: '',
        description: '',
        avgCalories: 'Calculated automaticly',
        avgProtein: 'Calculated automaticly'
    });

    const handleSave = () => {
        navigate("/mealsPlan");
    };

    const handleAdd = () => {
        navigate("/mealsPlanr");
    };

    const handlePattern = () => {
        navigate("/mealsPlan");
    };

    return (
        <Card className="p-5 shadow-sm" style={{ maxWidth: '800px', margin: 'auto' }}>
            <h1 className="text-center">
                <span className="text-danger">24.01.2025</span> <span className="text-success">Tuesday</span>
            </h1>

            <Form className="mt-4">
                <Row className="mb-3">
                    <Col>
                        <Form.Label>Hour:</Form.Label>
                        <Form.Control value={form.hour} disabled className="text-primary fw-bold" />
                    </Col>
                    <Col>
                        <Form.Label>Name:</Form.Label>
                        <Form.Control value={form.name} disabled className="text-primary fw-bold" />
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Excluded ingredients:</Form.Label>
                    <Form.Control placeholder="..." />
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Description:</Form.Label>
                    <Form.Control placeholder="..." />
                </Form.Group>

                <Row className="mb-3">
                    <Col>
                        <Form.Label>Average calories:</Form.Label>
                        <Form.Control value={form.avgCalories} disabled className="text-primary" />
                    </Col>
                    <Col>
                        <Form.Label>Average protein:</Form.Label>
                        <Form.Control value={form.avgProtein} disabled className="text-primary" />
                    </Col>
                </Row>

                <Row className="mb-4">
                    <Col>
                        <Form.Label>Average calories:</Form.Label>
                        <Form.Control value={form.avgCalories} disabled className="text-primary" />
                    </Col>
                    <Col>
                        <Form.Label>Average protein:</Form.Label>
                        <Form.Control value={form.avgProtein} disabled className="text-primary" />
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col className="d-grid">
                        <Button variant="success" onClick={handleSave}>Save changes</Button>
                    </Col>
                    <Col className="d-grid">
                        <Button variant="danger">Clear</Button>
                    </Col>
                </Row>

                <Row>
                    <Col className="d-grid">
                        <Button variant="success" onClick={handleAdd}>Add/Modify meals</Button>
                    </Col>
                    <Col className="d-grid">
                        <Button variant="primary" onClick={handlePattern} style={{ backgroundColor: '#5f27cd', borderColor: '#5f27cd' }}>
                            Use pattern
                        </Button>
                    </Col>
                </Row>
            </Form>
        </Card>
    );
};

export default EditMealForm;
