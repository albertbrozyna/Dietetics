import React, {useEffect} from 'react';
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
            <div className="client-info-wrapper">
                <div className="client-info-inner">
                    <ClientInfoCard />
                    <ReportList />
                </div>
            </div>

        </>
    );
}

export default ClientInfo;
