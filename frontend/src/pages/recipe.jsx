import React from 'react';
import './recipe.css';
import TopNavbar from '../components/Navbar';
import RecipeList from '../components/RecipeList';
import { Container } from 'react-bootstrap';

function Recipe() {
    return (
        <>
            <TopNavbar />
            <Container className="mt-4 d-flex justify-content-center">
                <RecipeList />
            </Container>
        </>
    );
}

export default Recipe;
