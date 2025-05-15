import React from 'react';
import './diets.css';
import TopNavbar from '../components/Navbar';
import PatternList from '../components/PatternList';

function Diets() {
    return (
        <>
            <TopNavbar />
            <div className="diet-page-wrapper d-flex justify-content-end align-items-center">
                <PatternList />
            </div>
        </>
    );
}

export default Diets;
