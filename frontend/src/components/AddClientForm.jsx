import React, { useState } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const AddClientForm = () => {
    const [email, setEmail] = useState('brozynaalbert@gmail.com');
    const [error, setError] = useState(true);
    const navigate = useNavigate();

    const handleAdd = () => {
        navigate("/changeClient");
    };

    const handleCancel = () => {
        navigate("/changeClient");
    };

    return (
        <Card className="p-5 text-center shadow-sm" style={{ maxWidth: '500px', margin: 'auto' }}>
            <h1 className="text-danger fw-bold">Dietician<span className="text-success">+</span></h1>
            <h3 className="text-success mt-3">Add new client</h3>

            <Form className="mt-4">
                <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        type="email"
                        value={email}
                        isInvalid={error}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && (
                        <Form.Control.Feedback type="invalid">
                            Client doesn’t exists
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <div className="d-grid gap-2 mt-4">
                    <Button
                        onClick={handleAdd}
                        variant="success"
                        size="lg">
                        Add
                    </Button>
                    <Button
                        onClick={handleCancel}
                        variant="danger"
                        size="lg">
                        Cancel
                    </Button>
                </div>
            </Form>
        </Card>
    );
};

export default AddClientForm;
