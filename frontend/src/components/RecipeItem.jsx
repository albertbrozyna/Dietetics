import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const RecipeItem = ({ recipe }) => {
    const navigate = useNavigate();

    const handleView = () => {
        navigate("/recipesView");
    };

    return (
        <Card className="recipe-item px-3 py-2 my-2">
            <Row className="align-items-center">
                <Col className="d-flex align-items-center">
                    <strong className="recipe-title-text mb-0">{recipe.name}</strong>
                </Col>
                <Col xs="auto" className="d-flex align-items-center">
                    <Button className="view-button" size="sm" onClick={handleView}>View</Button>
                </Col>
            </Row>
        </Card>
    );
};

export default RecipeItem;
