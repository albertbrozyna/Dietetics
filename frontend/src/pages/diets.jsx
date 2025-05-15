import React from 'react';
import './diets.css';
import TopNavbar from '../components/Navbar';
import PatternList from '../components/PatternList';
import { Container } from 'react-bootstrap';

function Diets() {
    return (
        <>
            <TopNavbar />
            <Container className="mt-4 d-flex justify-content-center">
                <PatternList />
            </Container>
        </>
    );
}

export default Diets;
