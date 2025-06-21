import React, {useState} from 'react';
import {Card, Form, Row, Col, Button} from 'react-bootstrap';
import {useNavigate} from "react-router-dom";
import { useLocation } from "react-router-dom";

import colors from "../constans/colors.js";
import theme from "../constans/theme.js";

const AddPatternForm = () => {
    const navigate = useNavigate();

    const location = useLocation();
    const givenPattern = location.state?.pattern;

    const [pattern, setPattern] = useState({
        dietName: givenPattern.name,
        dietPurpose: givenPattern.purpose,
        description: givenPattern.description,
        visibility: givenPattern.visibility,
        avgCalories: 'Calculated automaticly',
        avgProtein: 'Calculated automaticly',
    });

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;
        setPattern(prevForm => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleDelete = () => {
        navigate("/diets");
    };

    const handleSave = () => {
        navigate("/diets");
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
                Dietician<span style={{color: colors.primary_green, fontFamily: theme.fonts.body}}>+</span>
            </h1>

            <Card className="p-5 shadow-sm" style={{maxWidth: '800px', margin: 'auto', height: 'auto'}}>
                <h3 className="text-center" style={{color: '#531ECE', fontSize: '40px'}}>Add pattern:</h3>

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
                        <Form.Control placeholder="..."/>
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
                        <Col>
                            <Form.Label>Average calories:</Form.Label>
                            <Form.Control value={pattern.avgCalories} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={pattern.avgProtein} disabled/>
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
                                        setPattern(prev => ({...prev, visibility: e.target.value === "true"}))
                                    }
                                >
                                    <option value="true">Public</option>
                                    <option value="false">Private</option>
                                </Form.Select>
                            </Form.Group>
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
        </div>
    );
};

export default AddPatternForm;
