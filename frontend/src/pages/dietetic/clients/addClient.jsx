
import React, {useEffect} from 'react';
import './addClient.css';
import AddClientForm from '../../../components/AddClientForm.jsx';
import TopBar from "../../../components/TopLoginRegisterBar.jsx";
import TopNavbar from "../../../components/NavBar.jsx";

function AddClient() {
    useEffect(() => {
        document.body.classList.add('add-client-bg');

        return () => {
            document.body.classList.remove('add-client-bg');
        };
    }, []);

    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <TopNavbar />
            <AddClientForm />
        </div>
    );
}

export default AddClient;