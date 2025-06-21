import React, { useState } from 'react';
import { Card, Form, Row, Col, Button, Modal } from 'react-bootstrap';
import { useNavigate, useLocation } from "react-router-dom";

import colors from "../constans/colors.js";
import theme from "../constans/theme.js";
import axios from "axios";
import { DIET_API } from "../constans/config.js";

const AddPatternForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const givenPattern = location.state?.pattern;

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    console.log(givenPattern)
    const [pattern, setPattern] = useState({
        dietName: givenPattern.name,
        dietPurpose: givenPattern.notes,
        description: givenPattern.description,
        visibility: givenPattern.privateDiet,
        avgCalories: 'Calculated automatically',
        avgProtein: 'Calculated automatically',
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setPattern(prevForm => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${DIET_API}/delete/${givenPattern.id}`, {
                withCredentials: true
            });
            navigate("/diets");
        } catch (error) {
            console.error("Error deleting diet:", error);
        }
    };

    const handleSave = async () => {
        try {
            const dietData = {
                id: givenPattern.id,
                name: pattern.dietName,
                description: pattern.description,
                privateDiet: pattern.visibility,
                dietitianId: givenPattern.dietitianId,
                startDate: givenPattern.startDate,
                endDate: givenPattern.endDate,
                totalKcal: 0,
                totalProtein: 0,
                totalFats: 0,
                totalCarbs: 0,
                days: [],
                notes: pattern.dietPurpose
            };

            await axios.post(`${DIET_API}/update`, dietData, { withCredentials: true });
            navigate("/diets");
        } catch (error) {
            console.error("Error saving diet:", error);
        }
    };

    return (
        <div>
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                fontFamily: theme.fonts.body,
                textAlign: 'center',
                paddingBottom: '20px'
            }}>
                Dietician<span style={{ color: colors.primary_green, fontFamily: theme.fonts.body }}>+</span>
            </h1>

            <Card className="p-5 shadow-sm" style={{ maxWidth: '800px', margin: 'auto' }}>
                <h3 className="text-center" style={{ color: '#531ECE', fontSize: '40px' }}>Add pattern:</h3>

                <Form className="mt-4">
                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Diet name:</Form.Label>
                            <Form.Control
                                name="dietName"
                                placeholder="..."
                                value={pattern.dietName}
                                onChange={handleChange}
                            />
                        </Col>
                        <Col>
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control
                                name="dietPurpose"
                                placeholder="..."
                                value={pattern.dietPurpose}
                                onChange={handleChange}
                            />
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Description:</Form.Label>
                        <Form.Control
                            name="description"
                            placeholder="..."
                            value={pattern.description}
                            onChange={handleChange}
                        />
                    </Form.Group>

                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Average calories:</Form.Label>
                            <Form.Control value={pattern.avgCalories} disabled />
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={pattern.avgProtein} disabled />
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col>
                            <Form.Group>
                                <Form.Label>Visibility:</Form.Label>
                                <Form.Select
                                    name="visibility"
                                    value={pattern.visibility ? "true" : "false"}
                                    onChange={e =>
                                        setPattern(prev => ({ ...prev, visibility: e.target.value === "true" }))
                                    }
                                >
                                    <option value="true">Private</option>
                                    <option value="false">Public</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col className="d-grid">
                            <Button variant="success">Add/Modify meals</Button>
                        </Col>
                        <Col className="d-grid">
                            <Button variant="danger" onClick={() => setShowDeleteModal(true)}>Delete pattern</Button>
                        </Col>
                    </Row>

                    <div className="d-grid">
                        <Button variant="success" onClick={handleSave}>Save changes</Button>
                    </div>
                </Form>
            </Card>

            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Delete confirmation</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Do you really want to delete this pattern?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default AddPatternForm;
