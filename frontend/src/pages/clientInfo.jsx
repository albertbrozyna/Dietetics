import React, { useEffect } from 'react';
import './client/features/client-info/clientInfo.css';
import TopNavbar from '../components/Navbar';
import ClientInfoCard from '../components/ClientInfoCard';
import ReportList from '../components/ReportList';
import { Container, Row, Col } from 'react-bootstrap';

function ClientInfo() {
    useEffect(() => {
        document.body.classList.add('client-info-bg');
        return () => {
            document.body.classList.remove('client-info-bg');
        };
    }, []);

    return (
        <>
            <TopNavbar />
            <Container className="client-info-content">
                <Row className="gx-4 gy-4">
                    <Col md={6}>
                        <ClientInfoCard />
                    </Col>
                    <Col md={6}>
                        <ReportList />
                    </Col>
                </Row>
            </Container>

        </>
    );
}

export default ClientInfo;
