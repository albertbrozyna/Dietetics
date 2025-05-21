import React from 'react';
import { Card, Row, Col, Form } from 'react-bootstrap';
import { API_BASE_URL } from "../constans/config";


const ClientInfoCard = () => {
    const [client, setClient] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${API_BASE_URL}/clientinfo`) // adjust URL as needed
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Failed to fetch client data');
                }
                return res.json();
            })
            .then((data) => {
                setClient(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading client info...</p>;
    if (error) return <p>Error: {error}</p>;


    return (
        <Card className="p-4 shadow-sm mb-4">
            <h3 className="text-center">Albert Brożyna</h3>
            <hr className="border-success" />

            <Row className="mb-3">
                <Col>
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control value="30 November 1999" disabled />
                </Col>
            </Row>

            <Row className="mb-3">
                <Col>
                    <Form.Label>Gender</Form.Label>
                    <Form.Control value="Male" disabled />
                </Col>
                <Col>
                    <Form.Label>Age</Form.Label>
                    <Form.Control value="22" disabled />
                </Col>
            </Row>

            <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control value="JohnSmith@example.com" disabled />
            </Form.Group>

            <Row className="mb-4">
                <Col>
                    <Form.Label>Weight:</Form.Label>
                    <Form.Control value="96" disabled />
                </Col>
                <Col>
                    <Form.Label>Height:</Form.Label>
                    <Form.Control value="187" disabled />
                </Col>
            </Row>

            <h5 className="text-danger border-bottom border-danger pb-1">Allergies:</h5>
            <Card className="p-2 mb-4 bg-light">Bananas, everything, meals, cosmetics, scrap</Card>

            <h5 className="text-primary border-bottom border-primary pb-1">Additional info:</h5>
            <Card className="p-2 bg-light">Client likes to :)* wie co</Card>
        </Card>
    );
};

export default ClientInfoCard;
