import React, { useState } from 'react';
import { Card, Form, Row, Col, Button } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const AddPatternForm = () => {
    const navigate = useNavigate();
    const [pattern, setPattern] = useState({
        name: 'Mass diet',
        purpose: 'To gain muscles',
        description: '',
        avgCalories: 'Calculated automaticly',
        avgProtein: 'Calculated automaticly',
    });

    const handleDelete = () => {
        navigate("/diets");
    };

    const handleSave = () => {
        navigate("/diets");
    };

    return (
        <Card className="p-5 shadow-sm" style={{ maxWidth: '800px', margin: 'auto' }}>
            <h1 className="text-center text-danger fw-bold">Dietician<span className="text-success">+</span></h1>
            <h3 className="text-center text-primary mt-3">Add pattern:</h3>

            <Form className="mt-4">
                <Row className="mb-3">
                    <Col>
                        <Form.Label>Diet name:</Form.Label>
                        <Form.Control value={pattern.name} disabled className="text-primary" />
                    </Col>
                    <Col>
                        <Form.Label>Diet purpose:</Form.Label>
                        <Form.Control value={pattern.purpose} disabled className="text-primary" />
                    </Col>
                </Row>

                <Form.Group className="mb-3">
                    <Form.Label>Description:</Form.Label>
                    <Form.Control placeholder="..." />
                </Form.Group>

                <Row className="mb-3">
                    <Col>
                        <Form.Label>Average calories:</Form.Label>
                        <Form.Control value={pattern.avgCalories} disabled className="text-primary" />
                    </Col>
                    <Col>
                        <Form.Label>Average protein:</Form.Label>
                        <Form.Control value={pattern.avgProtein} disabled className="text-primary" />
                    </Col>
                </Row>

                <Row className="mb-4">
                    <Col>
                        <Form.Label>Average calories:</Form.Label>
                        <Form.Control value={pattern.avgCalories} disabled className="text-primary" />
                    </Col>
                    <Col>
                        <Form.Label>Average protein:</Form.Label>
                        <Form.Control value={pattern.avgProtein} disabled className="text-primary" />
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col className="d-grid">
                        <Button variant="success">Add/Modify meals</Button>
                    </Col>
                    <Col className="d-grid">
                        <Button variant="danger" onClick={handleDelete}>Delete pattern</Button>
                    </Col>
                </Row>

                <div className="d-grid">
                    <Button variant="success" onClick={handleSave}>Save changes</Button>
                </div>
            </Form>
        </Card>
    );
};

export default AddPatternForm;
