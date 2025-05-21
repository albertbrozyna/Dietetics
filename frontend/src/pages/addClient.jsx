
import React from 'react';
import './addClient.css';
import AddClientForm from '../components/AddClientForm';

function AddClient() {
    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <AddClientForm />
        </div>
    );
}

export default AddClient;