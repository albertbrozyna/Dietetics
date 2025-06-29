import React, {useState, useEffect} from 'react';
import {Card, Form, Row, Col, Button, Modal} from 'react-bootstrap';
import {useNavigate, useLocation} from 'react-router-dom';
import axios from 'axios';

import colors from "../../../../constans/colors.js";
import theme from "../../../../constans/theme.js";
import {DIET_API} from "../../../../constans/config.js";

const STORAGE_KEY = "addDietFormData";

const AddDietForm = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem("user"));
    const dietitianId = user?.id;

    // Załaduj dane z sessionStorage lub z location.state.copy albo puste
    const savedData = sessionStorage.getItem(STORAGE_KEY);
    const copiedPattern = location.state?.copy;

    const initialPattern = savedData
        ? JSON.parse(savedData)
        : {
            dietName: copiedPattern?.dietName || '',
            purpose: copiedPattern?.purpose || '',
            description: copiedPattern?.description || '',
            avgCalories: 'Calculated automatically',
            avgProtein: 'Calculated automatically',
            visibility: copiedPattern?.visibility ?? true
        };

    const [pattern, setPattern] = useState(initialPattern);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [errors, setErrors] = useState({});

    // Za każdym razem gdy pattern się zmienia, zapisujemy go do sessionStorage
    useEffect(() => {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pattern));
    }, [pattern]);

    const clearFormData = () => {
        sessionStorage.removeItem(STORAGE_KEY);
    };

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;
        setPattern(prevForm => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: false
        }));
    };

    const handleAdd = async () => {
        const newErrors = {};

        if (!pattern.dietName.trim()) newErrors.dietName = true;
        if (!pattern.purpose.trim()) newErrors.purpose = true;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const dietData = {
                name: pattern.dietName,
                description: pattern.description,
                purpose: pattern.purpose,
                dietitianId: dietitianId,
                privateDiet: pattern.visibility,
                totalKcal: 0,
                totalProtein: 0,
                totalFats: 0,
                totalCarbs: 0,
                days: location.state.days
            };

            await axios.post(`${DIET_API}/add`, dietData, {
                withCredentials: true
            });

            clearFormData(); // wyczyść dane po dodaniu
            navigate("/diets");
        } catch (error) {
            console.error("Error adding diet:", error);
        }
    };

    // Przygotuj dane do przekazania do /diets/new-plan
    const newPlanState = {
        ...pattern,
        days: location.state?.days || [],
        day: location.state?.day || null
    };

    return (
        <div>
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                textAlign: 'center',
                paddingBottom: '20px',
                fontFamily: theme.fonts.body
            }}>
                Dietician<span style={{color: colors.primary_green}}>+</span>
            </h1>

            <Card className="p-5 shadow-sm" style={{maxWidth: '800px', margin: 'auto'}}>
                <h3 className="text-center" style={{color: '#531ECE', fontSize: '40px'}}>Add diet:</h3>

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
                            />
                            <Form.Control.Feedback type="invalid">
                                This field is required.
                            </Form.Control.Feedback>
                        </Col>
                        <Col>
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control
                                name="purpose"
                                placeholder="..."
                                value={pattern.purpose}
                                onChange={handleChange}
                                isInvalid={errors.purpose}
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
                            style={{maxHeight: '200px', overflowY: 'auto'}}
                        />
                    </Form.Group>

                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Average calories:</Form.Label>
                            <Form.Control value={pattern.avgCalories} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={pattern.avgProtein} disabled/>
                        </Col>
                    </Row>

                    <Row className="mb-4">
                        <Col className="d-grid">
                            <Form.Group>
                                <Form.Label>Visibility:</Form.Label>
                                <Form.Select
                                    name="visibility"
                                    value={pattern.visibility ? "true" : "false"}
                                    onChange={e =>
                                        setPattern(prev => ({...prev, visibility: e.target.value === "true"}))
                                    }
                                >
                                    <option value="true">Public</option>
                                    <option value="false">Private</option>
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col className="d-grid">
                            <Form.Label style={{visibility: 'hidden'}}>Spacer</Form.Label>
                            <Button variant="success"
                                    onClick={() => navigate("/diets/new-plan", {state: newPlanState})}>
                                Add/Modify meals
                            </Button>
                        </Col>
                    </Row>

                    <Row>
                        <Col className="d-grid">
                            <Button variant="success" onClick={handleAdd}>Add diet</Button>
                        </Col>
                        <Col className="d-grid">
                            <Button variant="danger" onClick={() => {
                                clearFormData();
                                setShowCancelModal(true);
                            }}>Cancel</Button>
                        </Col>
                    </Row>
                </Form>
            </Card>

            <Modal show={showCancelModal} onHide={() => setShowCancelModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Cancel confirmation</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Do you really want to abort this process?
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowCancelModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={() => navigate("/diets")}>
                        Abort
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default AddDietForm;
