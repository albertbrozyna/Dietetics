import React from 'react';
import { Card, Button, Row, Col } from 'react-bootstrap';
import {useNavigate} from "react-router-dom";

const reports = [
    { title: "24 october 2024", date: "24 october 2024" },
    { title: "24 october 2024", date: "24 october 2024" }
];

const ReportList = () => {
    const navigate = useNavigate();

    const handleCheck = () => {
        navigate("/report");
    };

    return (
        <Card className="p-4 shadow-sm">
            <h4 className="text-center mb-4" style={{color: '#531ECE', fontSize: "35px"}}>Raports:</h4>
            {reports.map((report, idx) => (
                <Card key={idx} className="mb-3 p-3 border">
                    <div><strong className="text-danger">Title:</strong> <span className="text-success">{report.title}</span></div>
                    <div><strong className="text-danger">Date:</strong> <span className="text-success">{report.date}</span></div>
                    <Row className="mt-3">
                        <Col>
                            <Button variant="success" className="w-100" onClick={handleCheck}>Check</Button>
                        </Col>
                        <Col>
                            <Button variant="danger" className="w-100">Delete</Button>
                        </Col>
                    </Row>
                </Card>
            ))}
        </Card>
    );
};

export default ReportList;
