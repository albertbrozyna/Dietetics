import React, {useEffect, useState} from 'react';
import {Card, Form, Row, Col, Button, Modal} from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

import colors from "../../../../constans/colors.js";
import theme from "../../../../constans/theme.js";
import axios from "axios";
import {DIET_API} from "../../../../constans/config.js";

// Modify diets screen /dietsModifyDiets
const AddPatternForm = ({ pattern: givenPattern }) => {
    const navigate = useNavigate();
    // Error before was used location, now I use parameter
    // const givenPattern = location.state?.pattern;

    console.log(givenPattern)

    // Diet API
    const dietApi = axios.create({
        baseURL: DIET_API,
        timeout: 5000
    });

    const user = JSON.parse(localStorage.getItem("user"));
    const dietitianId = user?.id;
    const isOwner = givenPattern.dietitianId === dietitianId;

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [errors, setErrors] = useState({});

    // use pattern passed in location
    const [pattern, setPattern] = useState({
        dietId: givenPattern.id,
        dietName: givenPattern.name,
        purpose: givenPattern.purpose,
        description: givenPattern.description,
        visibility: givenPattern.privateDiet,
        // TODO or TO DELETE
        avgCalories: 'Calculated automatically',
        avgProtein: 'Calculated automatically',
    });

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target;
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
            // Delete diet
            await dietApi.delete(`/delete/${givenPattern.id}`, {
                withCredentials: true
            });
            // Go back to diets
            navigate("/diets");
        } catch (error) {
            console.error("Error deleting diet:", error);
        }
    };

    // Save diets
    const handleSave = async () => {
        const newErrors = {};

        // Check if fields are not empty
        if (!pattern.dietName.trim()) newErrors.dietName = true;
        if (!pattern.purpose.trim()) newErrors.purpose = true;

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            const dietData = {
                id: givenPattern.id,
                name: pattern.dietName,
                description: pattern.description,
                purpose: pattern.purpose,
                privateDiet: pattern.visibility,
                dietitianId: givenPattern.dietitianId,
                startDate: givenPattern.startDate,
                endDate: givenPattern.endDate,
                totalKcal: 0,
                totalProtein: 0,
                totalFats: 0,
                totalCarbs: 0,
                days: []
            };

            // Update data
            await dietApi.post(`/update`, dietData, {withCredentials: true});
            navigate("/diets");
        } catch (error) {
            console.error("Error saving diet:", error);
        }
    };

    // Function to convert normal days into days with label "Day1" itd
    const transformToMealPlanData = (rawDays) => {
        return rawDays.map((dayObj, index) => {
            const label = `Day ${index + 1}`;
            const recipes = dayObj.recipes || {};
            const meals = Object.entries(recipes).map(([time, recipe]) => ({
                time,
                ...recipe
            }));

            return {
                label,
                meals
            };
        });
    };

    // Handling navigation to add/modify meals
    const handleAddModifyMeals = () => {
        const mealPlanData = transformToMealPlanData(givenPattern.days);
        navigate("/diets/new-plan",{
            state:{
                // Pass meal plan data as days with labels
                mealPlanData
            }
        });
    };


    return (
        <div>
            {/*Header dietitian+*/}
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                fontFamily: theme.fonts.body,
                textAlign: 'center',
                paddingBottom: '20px'
            }}>
                Dietitian<span style={{color: colors.primary_green}}>+</span>
            </h1>

            {/*If user is owner he can edit it*/}
            <Card className="p-5 shadow-sm" style={{maxWidth: '800px', margin: 'auto'}}>
                <h3 className="text-center" style={{color: '#531ECE', fontSize: '40px'}}>
                    {isOwner ? "Edit pattern:" : "View pattern:"}
                </h3>

                <Form className="mt-4">
                    <Row className="mb-3">
                        <Col>
                            {/*Diet name*/}
                            <Form.Label>Diet name:</Form.Label>
                            <Form.Control
                                name="dietName"
                                placeholder="..."
                                value={pattern.dietName}
                                onChange={handleChange}
                                isInvalid={errors.dietName}
                                readOnly={!isOwner}
                            />
                            {/*Feedback info*/}
                            <Form.Control.Feedback type="invalid">
                                This field is required.
                            </Form.Control.Feedback>
                        </Col>
                        <Col>
                            {/*Purpose of the diet*/}
                            <Form.Label>Diet purpose:</Form.Label>
                            <Form.Control
                                name="purpose"
                                placeholder="..."
                                value={pattern.purpose}
                                onChange={handleChange}
                                isInvalid={errors.purpose}
                                readOnly={!isOwner}
                            />

                            <Form.Control.Feedback type="invalid">
                                This field is required.
                            </Form.Control.Feedback>
                        </Col>
                    </Row>

                    {/*Description*/}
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

                    <Row className="mb-3">
                        <Col>
                            <Form.Group>
                                {/*Visibility od the diet*/}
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

                    {/*If is owner then allow to navigate to add/modify meals*/}
                    {isOwner ? (
                        <>
                            <Row className="mb-3">
                                <Col className="d-grid">
                                    {/*Navigate to add/modify meals*/}
                                    <Button variant="success" onClick={handleAddModifyMeals}>Add/Modify meals</Button>
                                </Col>
                                <Col className="d-grid">
                                    {/*Delete option*/}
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
                            <Row className="mb-3">
                                <Col className="d-grid">
                                    <Button variant="primary" onClick={() => navigate("/diets/show-diet", {state: pattern})}>
                                        Show diet plan
                                    </Button>
                                </Col>
                                <Col className="d-grid">
                                    <Button variant="secondary"
                                            onClick={() => navigate("/addDiet", {state: {copy: pattern}})}>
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
