import React from 'react';
import './changeClient.css';
import TopNavbar from '../components/Navbar';
import ClientList from '../components/ClientList';

function ChangeClient() {
    return (
        <>
            <TopNavbar />
            <div className="change-client-wrapper">
                <ClientList />
            </div>
        </>
    );
}

export default ChangeClient;
