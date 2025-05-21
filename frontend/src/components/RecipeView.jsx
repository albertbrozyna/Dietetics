import React from 'react';
import { Card, Button, Row, Col, CloseButton, ListGroup } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const RecipeView = () => {
    const navigate = useNavigate();
    const ingredients = [
        'Chleb 500 g',
        'Składnik1 ilość',
        'Składnik1',
        'Składnik1',
        'Składnik1'
    ];

    const handleDelete = () => {
        navigate("/recipes");
    };

    const preparation = [
        'wrzuć składnik 1 do składnika 2 i dodaj coś tam Składnik1',
        'wrzuć składnik 1 do składnika 2 i dodaj coś tam Składnik1'
    ];

    return (
        <Card className="p-4 shadow-sm" style={{ maxWidth: '900px', margin: 'auto', position: 'relative' }}>
            <CloseButton style={{ position: 'absolute', top: '15px', right: '20px' }} variant="white" className="bg-danger p-2" />

            <h3 className="text-success text-center mb-4">Schabowe i żeberka</h3>

            <Row>
                <Col md={6}>
                    <h5 className="text-center text-danger border-bottom border-primary pb-2">Ingredients</h5>
                    <ListGroup variant="flush" className="mb-3">
                        {ingredients.map((item, idx) => (
                            <ListGroup.Item key={idx} className="border-0 ps-0">• {item}</ListGroup.Item>
                        ))}
                    </ListGroup>
                    <div className="d-grid">
                        <Button variant="success">Edit</Button>
                    </div>
                </Col>

                <Col md={6}>
                    <div className="d-flex justify-content-end mb-2 gap-2">
                        <Button variant="success">Edit</Button>
                        <Button variant="danger" onClick={handleDelete}>Delete</Button>
                    </div>
                    <img
                        src="/schabowy.jpg"
                        alt="Dish"
                        style={{ width: '100%', borderRadius: '10px' }}
                    />
                </Col>
            </Row>

            <h5 className="text-success mt-4">Preparation</h5>
            <hr className="border-danger" />

            <ol className="ps-3">
                {preparation.map((step, idx) => (
                    <li key={idx} className="mb-2">{step}</li>
                ))}
            </ol>
        </Card>
    );
};

export default RecipeView;
