import React, { useState, useEffect, useRef } from 'react';
import { Card, Row, Col, Form, Button, Image } from 'react-bootstrap';
import axios from 'axios';
import { CLIENT_API } from "../../../../constans/config";

const ClientInfoCard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [editingHeight, setEditingHeight] = useState(false);
    const [heightValue, setHeightValue] = useState('');
    const fileInputRef = useRef();

    const calculateAge = (dateString) => {
        const birthDate = new Date(dateString);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    const fetchClientInfo = async () => {
        try {
            const userLS = JSON.parse(localStorage.getItem('user'));
            if (!userLS) throw new Error("Missing user info");

            const response = await axios.get(CLIENT_API, {
                withCredentials: true,
                params: { clientId: userLS.id }
            });

            const age = response.data.dateOfBirth ? calculateAge(response.data.dateOfBirth) : '';

            const avatarUrl = `${CLIENT_API}/avatar/${response.data.id}`;

            setUser({ ...response.data, age, avatarUrl });
            setHeightValue(response.data.height || '');
        } catch (err) {
            setError(err.message || 'Failed to fetch client info');
        } finally {
            setLoading(false);
        }
    };


    const handleHeightSave = async () => {
        try {
            const payload = {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                dateOfBirth: user.dateOfBirth,
                gender: user.gender,
                email: user.email,
                role: user.role,
                password: user.password,
                weight: user.weight,
                height: heightValue,
                allergies: user.allergies,
                additionalInfo: user.additionalInfo,
                clientIds: user.clientIds,
                clientReports: user.clientReports,
                diet: user.diet
            };

            await axios.put(`${CLIENT_API}/update`, payload, { withCredentials: true });

            setUser(prev => ({ ...prev, height: heightValue }));
            setEditingHeight(false);
        } catch (err) {
            alert("Failed to update height");
            console.log(err);
        }
    };


    const handleAvatarClick = () => {
        fileInputRef.current.click();
    };

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("avatar", file);
        formData.append("clientId", user.id);

        try {
            await axios.post(`${CLIENT_API}/upload-avatar`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                withCredentials: true,
            });

            setUser(prev => ({
                ...prev,
                avatarUrl: `${CLIENT_API}/avatar/${prev.id}?t=${Date.now()}`
            }));
        } catch (err) {
            alert("Failed to upload avatar");
            console.log(err);
        }
    };


    useEffect(() => {
        fetchClientInfo();
    }, []);

    if (loading) return <p>Loading client info...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <Card className="p-4 shadow-sm mb-4">
            <div className="d-flex align-items-center flex-column text-center mb-3">
                <div style={{position: 'relative', width: 100, height: 100}} onClick={handleAvatarClick}>
                    <Image
                        src={user.avatarUrl || ''}
                        roundedCircle
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            border: '2px solid #ccc',
                            cursor: 'pointer'
                        }}
                        alt="avatar"
                    />

                    <img
                        src="../src/icons/edit-avatar.png"
                        alt="Edit avatar"
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: 24,
                            height: 24,
                            backgroundColor: 'white',
                            borderRadius: '50%',
                            border: '1px solid #ccc',
                            padding: 2
                        }}
                    />

                    <Form.Control
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{display: 'none'}}
                        onChange={handleAvatarChange}
                    />
                </div>

                <h3 className="mt-2">{user.firstName} {user.lastName}</h3>
            </div>

            <hr className="border-success"/>

            <Row className="mb-3">
                <Col>
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control value={user.dateOfBirth || ''} disabled/>
                </Col>
            </Row>

            <Row className="mb-3">
                <Col>
                    <Form.Label>Gender</Form.Label>
                    <Form.Control value={user.gender || ''} disabled/>
                </Col>
                <Col>
                    <Form.Label>Age</Form.Label>
                    <Form.Control value={user.age || ''} disabled/>
                </Col>
            </Row>

            <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control value={user.email || ''} disabled/>
            </Form.Group>

            <Row className="mb-4 align-items-end">
                <Col>
                    <Form.Label>Weight</Form.Label>
                    <Form.Control value={user.weight || ''} disabled />
                </Col>
                <Col>
                    <Form.Label>Height</Form.Label>
                    {editingHeight ? (
                        <div className="d-flex">
                            <Form.Control
                                type="number"
                                value={heightValue}
                                onChange={(e) => setHeightValue(e.target.value)}
                            />
                            <Button
                                variant="success"
                                className="ms-2"
                                onClick={handleHeightSave}
                            >
                                Save
                            </Button>
                        </div>
                    ) : (
                        <div className="d-flex">
                            <Form.Control value={user.height || ''} disabled />
                            <Button
                                variant="outline-primary"
                                className="ms-2"
                                onClick={() => setEditingHeight(true)}
                            >
                                Edit
                            </Button>
                        </div>
                    )}
                </Col>
            </Row>

            <h5 className="border-bottom border-danger pb-1 text-center">Allergies:</h5>
            <Card className="p-2 mb-4 bg-light">{user.allergies || 'None'}</Card>

            <h5 className="border-bottom border-primary pb-1 text-center">Additional info:</h5>
            <Card className="p-2 bg-light">{user.additionalInfo || 'No additional info'}</Card>
        </Card>
    );
};

export default ClientInfoCard;
