import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form } from 'react-bootstrap';
import axios from 'axios'; // You forgot to import axios
import { DIETETIC_API } from "../constans/config";

const ClientInfoCard = () => {
    const [client, setClient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [dietitianId, setDietitianId] = useState(null);
    const [selectedClientId, setSelectedClientId] = useState(null);

    const fetchClientInfo = async () => {
        try {
            const selectedUser = JSON.parse(localStorage.getItem('selectedClient'));
            const user = JSON.parse(localStorage.getItem('user'));

            if (!selectedUser || !user) {
                throw new Error("Missing selected client or user info");
            }

            setDietitianId(user.id);
            setSelectedClientId(selectedUser);

            const response = await axios.get(`${DIETETIC_API}/clientinfo`, {
                withCredentials: true,
                params: {
                    dietitianId: user.id,
                    clientId: selectedUser
                }
            });
                
            setClient(response.data);
            setLoading(false);
        } catch (error) {
            setError(error.message || 'Failed to fetch client info');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchClientInfo();
    }, []);

    if (loading) return <p>Loading client info...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <Card className="p-4 shadow-sm mb-4">
            <h3 className="text-center">{client.firstName} {client.lastName}</h3>
            <hr className="border-success" />

            <Row className="mb-3">
                <Col>
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control value={client.dateOfBirth || ''} disabled />
                </Col>
            </Row>

            <Row className="mb-3">
                <Col>
                    <Form.Label>Gender</Form.Label>
                    <Form.Control value={client.gender || ''} disabled />
                </Col>
                <Col>
                    <Form.Label>Age</Form.Label>
                    <Form.Control value={client.age || ''} disabled />
                </Col>
            </Row>

            <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control value={client.email || ''} disabled />
            </Form.Group>

            <Row className="mb-4">
                <Col>
                    <Form.Label>Weight:</Form.Label>
                    <Form.Control value={client.weight || ''} disabled />
                </Col>
                <Col>
                    <Form.Label>Height:</Form.Label>
                    <Form.Control value={client.height || ''} disabled />
                </Col>
            </Row>

            <h5 className="text-danger border-bottom border-danger pb-1">Allergies:</h5>
            <Card className="p-2 mb-4 bg-light">{client.allergies || 'None'}</Card>

            <h5 className="text-primary border-bottom border-primary pb-1">Additional info:</h5>
            <Card className="p-2 bg-light">{client.additionalInfo || 'No additional info'}</Card>
        </Card>
    );
};

export default ClientInfoCard;
