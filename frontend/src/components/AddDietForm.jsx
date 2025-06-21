import React, {useState} from 'react';
import {Card, Form, Row, Col, Button} from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const AddDietForm = () => {
    const navigate = useNavigate();
    const [pattern, setPattern] = useState({
        dietName: '',
        dietPurpose: '',
        // excluded: '',
        description: '',
        avgCalories: 'Calculated automatically',
        avgProtein: 'Calculated automatically',
        visibility: true
    });

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;
        setPattern(prevForm => ({
            ...prevForm,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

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

            <Card className="p-5 shadow-sm" style={{maxWidth: '800px', margin: 'auto', height: 'auto'}}>
                <h3 className="text-center" style={{color: '#531ECE', fontSize: '40px'}}>Add diet:</h3>

                <Form className="mt-4">
                    <Row className="mb-3">
                        <Col>
                            <Form.Label>Diet name:</Form.Label>
                            <Form.Control
                                name="dietName"
                                placeholder="..."
                                value={pattern.name}
                                onChange={handleChange}
                            />
                        </Col>
                        <Col>
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control
                                name="dietPurpose"
                                placeholder="..."
                                value={pattern.purpose}
                                onChange={handleChange}
                            />
                        </Col>
                    </Row>

                    {/*<Form.Group className="mb-3">*/}
                    {/*    <Form.Label>Excluded ingredients:</Form.Label>*/}
                    {/*    <Form.Control placeholder="..."/>*/}
                    {/*</Form.Group>*/}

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
                            <Form.Control value={pattern.avgCalories} disabled/>
                        </Col>
                        <Col>
                            <Form.Label>Average protein:</Form.Label>
                            <Form.Control value={pattern.avgProtein} disabled/>
                        </Col>
                    </Row>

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
                            <Button variant="success">Add/Modify meals</Button>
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
