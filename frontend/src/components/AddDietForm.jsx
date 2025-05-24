import React, { useState } from 'react';
import { Card, Form, Row, Col, Button } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const AddDietForm = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: 'Mass diet',
        purpose: 'To gain muscles',
        excluded: '',
        description: '',
        avgCalories: 'Calculated automaticly',
        avgProtein: 'Calculated automaticly'
    });

    const handleAdd = () => {
        navigate("/diets");
    };

    const handleCancel = () => {
        navigate("/diets");
    };

    return (
        <div>
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: 'red',
                textAlign: 'center',
                paddingBottom: '20px'
            }}>
                Dietician<span style={{color: 'green'}}>+</span>
            </h1>

            <Card className="p-5 shadow-sm" style={{maxWidth: '800px', margin: 'auto', height: '650px'}}>
                <h3 className="text-center" style={{color: '#531ECE', fontSize: '40px'}}>Add diet:</h3>

                <Form className="mt-4">
                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Diet name:</Form.Label>
                            <Form.Control value={form.name} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control value={form.purpose} disabled/>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Excluded ingredients:</Form.Label>
                        <Form.Control placeholder="..."/>
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Description:</Form.Label>
                        <Form.Control placeholder="..."/>
                    </Form.Group>

                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Average calories:</Form.Label>
                            <Form.Control value={form.avgCalories} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={form.avgProtein} disabled/>
                        </Col>
                    </Row>

                    <Row className="mb-4">
                        <Col>
                            <Form.Label>Average calories:</Form.Label>
                            <Form.Control value={form.avgCalories} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={form.avgProtein} disabled/>
                        </Col>
                    </Row>

                    <Row>
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleAdd}>Add diet</Button>
                        </Col>
                        <Col className="d-grid">
                            <Button variant="danger" onClick={handleCancel}>Cancel</Button>
                        </Col>
                    </Row>
                </Form>
            </Card>
        </div>
    );
};

export default AddDietForm;
