
import React from 'react';
import './addClient.css';
import AddClientForm from '../components/AddClientForm';
import TopBar from "../components/TopLoginRegisterBar.jsx";
import TopNavbar from "../components/NavBar.jsx";

function AddClient() {
    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <TopNavbar />
            <AddClientForm />
        </div>
    );
}

export default AddClient;