import React, { useEffect, useState } from 'react';
import { Card, Button, Row, Col, Spinner } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import { getClientReports, deleteReport } from '../features/report/reportService.js';

const ReportList = () => {
    // TODO Wyglad strony, pozycjonowanie itd
    // TODO lapanie bledow try catch testy itd zwracanie bledów z springboota
    // TODO optymalizacja kodu
    // TODO do pomyślenia jakie info wyświetlać przy wyswietlaniu raportow\
    const navigate = useNavigate();
    // Reports
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // Dietitian and user info

    useEffect(() => {
        const selectedUser = JSON.parse(localStorage.getItem('selectedClient'));
        const user = JSON.parse(localStorage.getItem('user'));

        if (!selectedUser || !user) {
            throw new Error("Missing selected client or user info");
        }

        const fetchReports = async () => {
            try {
                const data = await getClientReports(selectedUser);
                setReports(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    const handleCheck = (reportId) => {
        navigate(`/report/${reportId}`);
    };

    const handleDelete = async (reportId) => {
        try {
            await deleteReport(reportId);
            setReports(reports.filter(report => report.id !== reportId));
        } catch (err) {
            console.error('Failed to delete report:', err);
        }
    };

    if (loading) {
        return (
            <div className="text-center mt-5">
                <Spinner animation="border" variant="primary" />
            </div>
        );
    }

    if (error) {
        return (
            <Card className="p-4 shadow-sm">
                <div className="text-danger">Error loading reports: {error}</div>
            </Card>
        );
    }

    if (reports.length === 0) {
        return (
            <Card className="p-4 shadow-sm">
                <h4 className="text-center">No reports found</h4>
            </Card>
        );
    }

    return (
        <Card className="p-4 shadow-sm">
            <h4 className="text-center mb-4" style={{ color: '#531ECE', fontSize: "35px" }}>Reports:</h4>
            {reports.map((report) => (
                <Card key={report.id} className="mb-3 p-3 border">
                    <div><strong className="text-danger">Date:</strong>
                        <span className="text-success"> {new Date(report.date).toLocaleDateString()}</span>
                    </div>
                    <div><strong className="text-danger">Weight:</strong>
                        <span className="text-success"> {report.weightKg} kg</span>
                    </div>
                    <Row className="mt-3">
                        <Col>
                            <Button
                                variant="success"
                                className="w-100"
                                onClick={() => handleCheck(report.id)}
                            >
                                Check
                            </Button>
                        </Col>
                        <Col>
                            <Button
                                variant="danger"
                                className="w-100"
                                onClick={() => handleDelete(report.id)}
                            >
                                Delete
                            </Button>
                        </Col>
                    </Row>
                </Card>
            ))}
        </Card>
    );
};

export default ReportList;