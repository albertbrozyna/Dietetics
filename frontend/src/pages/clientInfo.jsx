import React from 'react';
import './clientInfo.css';
import TopNavbar from '../components/Navbar';
import ClientInfoCard from '../components/ClientInfoCard';
import ReportList from '../components/ReportList';
import { Container, Row, Col } from 'react-bootstrap';

function ClientInfo() {
    return (
        <>
            <TopNavbar />
            <Container className="mt-4">
                <Row>
                    <Col md={6}><ClientInfoCard /></Col>
                    <Col md={6}><ReportList /></Col>
                </Row>
            </Container>
        </>
    );
}

export default ClientInfo;
