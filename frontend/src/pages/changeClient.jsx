import React from 'react';
import './changeClient.css';
import TopNavbar from '../components/Navbar';
import ClientList from '../components/ClientList';
import { Container } from 'react-bootstrap';

function ChangeClient() {
    return (
        <>
            <TopNavbar />
            <Container
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: 'calc(100vh - 100px)'
                }}
            >
                <ClientList />
            </Container>

        </>
    );
}

export default ChangeClient;
