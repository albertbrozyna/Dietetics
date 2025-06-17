import
    React, {useEffect} from 'react';
import './clientInfo.css';
import  ClientTopNavbar from '../ClientNavBar.jsx';
import ClientInfoCard from './clientInfoCard.jsx';
import ReportList from './clientReportList.jsx';
import { Container, Row, Col } from 'react-bootstrap';

function ClientMyInfo() {

    useEffect(() => {
        document.body.classList.add('client-info-bg');

        return () => {
            document.body.classList.remove('client-info-bg');
        };
    }, []);

    return (
        <>
            <ClientTopNavbar />
            <div className="client-info-wrapper">
                <div className="client-info-inner">
                    <ClientInfoCard />
                    <ReportList />
                </div>
            </div>

        </>
    );
}

export default ClientMyInfo;
