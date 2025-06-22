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

    const user = JSON.parse(localStorage.getItem("user"));
    const dietitianId = user?.id;
    const isOwner = givenPattern.dietitianId === dietitianId;

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [errors, setErrors] = useState({});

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
        if (!isOwner) return;

        setPattern(prevForm => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: false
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
        const newErrors = {};

        if (!pattern.dietName.trim()) newErrors.dietName = true;
        if (!pattern.dietPurpose.trim()) newErrors.dietPurpose = true;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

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
                Dietician<span style={{ color: colors.primary_green }}>+</span>
            </h1>

            <Card className="p-5 shadow-sm" style={{ maxWidth: '800px', margin: 'auto' }}>
                <h3 className="text-center" style={{ color: '#531ECE', fontSize: '40px' }}>
                    {isOwner ? "Edit pattern:" : "View pattern:"}
                </h3>

                <Form className="mt-4">
                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Diet name:</Form.Label>
                            <Form.Control
                                name="dietName"
                                placeholder="..."
                                value={pattern.dietName}
                                onChange={handleChange}
                                isInvalid={errors.dietName}
                                readOnly={!isOwner}
                            />
                            <Form.Control.Feedback type="invalid">
                                This field is required.
                            </Form.Control.Feedback>
                        </Col>
                        <Col>
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control
                                name="dietPurpose"
                                placeholder="..."
                                value={pattern.dietPurpose}
                                onChange={handleChange}
                                isInvalid={errors.dietPurpose}
                                readOnly={!isOwner}
                            />
                            <Form.Control.Feedback type="invalid">
                                This field is required.
                            </Form.Control.Feedback>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Description:</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={4}
                            name="description"
                            placeholder="..."
                            value={pattern.description}
                            onChange={handleChange}
                            readOnly={!isOwner}
                            style={{ maxHeight: '200px', overflowY: 'auto' }}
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
                                        isOwner && setPattern(prev => ({
                                            ...prev,
                                            visibility: e.target.value === "true"
                                        }))
                                    }
                                    disabled={!isOwner}
                                >
                                    <option value="true">Private</option>
                                    <option value="false">Public</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                    </Row>

                    {isOwner ? (
                        <>
                            <Row className="mb-3">
                                <Col className="d-grid">
                                    <Button variant="success">Add/Modify meals</Button>
                                </Col>
                                <Col className="d-grid">
                                    <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
                                        Delete pattern
                                    </Button>
                                </Col>
                            </Row>

                            <div className="d-grid">
                                <Button variant="success" onClick={handleSave}>Save changes</Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="mb-3 d-grid">
                                <Button variant="primary" onClick={() => console.log("Show diet plan")}>
                                    Show diet plan
                                </Button>
                            </div>

                            <Row className="mb-3">
                                <Col className="d-grid">
                                    <Button variant="success" onClick={() => console.log("Apply pattern")}>
                                        Apply pattern
                                    </Button>
                                </Col>
                                <Col className="d-grid">
                                    <Button variant="secondary" onClick={() => console.log("Create copy")}>
                                        Create copy
                                    </Button>
                                </Col>
                            </Row>
                        </>
                    )}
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
