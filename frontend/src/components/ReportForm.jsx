import React from 'react';
import { Card, Row, Col, Form, CloseButton } from 'react-bootstrap';

const ReportForm = () => {
    return (
        <Card className="p-4 shadow-sm" style={{ maxWidth: '1000px', margin: 'auto', position: 'relative' }}>
            <CloseButton style={{ position: 'absolute', top: '15px', right: '20px' }} variant="white" className="bg-danger p-2" />

            <h3 className="text-center text-success mb-3">Raports:</h3>
            <hr className="border-success" />

            <Form>
                <Row className="mb-3">
                    <Col md={4}>
                        <Form.Label>Date:</Form.Label>
                        <Row>
                            <Col>
                                <Form.Control value="30" disabled />
                            </Col>
                            <Col>
                                <Form.Control value="1999" disabled />
                            </Col>
                            <Col>
                                <Form.Control value="October" disabled />
                            </Col>
                        </Row>
                    </Col>
                    <Col md={4}>
                        <Form.Label>Weight:</Form.Label>
                        <Form.Control value="96" disabled />
                    </Col>
                    <Col md={4}>
                        <Form.Label>Abdominal circ:</Form.Label>
                        <Form.Control value="187" disabled />
                    </Col>
                </Row>

                <Row className="mb-3">
                    <Col>
                        <Form.Label>Biceps circ:</Form.Label>
                        <Form.Control value="96" disabled />
                    </Col>
                    <Col>
                        <Form.Label>Waist circ:</Form.Label>
                        <Form.Control value="187" disabled />
                    </Col>
                    <Col>
                        <Form.Label>Other circ:</Form.Label>
                        <Form.Control value="96" disabled />
                    </Col>
                    <Col>
                        <Form.Label>Waist circ:</Form.Label>
                        <Form.Control value="187" disabled />
                    </Col>
                </Row>

                <Form.Group>
                    <Form.Label>Additional info:</Form.Label>
                    <Form.Control as="textarea" rows={3} value="I don’t like you" disabled />
                </Form.Group>
            </Form>
        </Card>
    );
};

export default ReportForm;
