import React, {useEffect} from 'react';
import './report.css';
import ReportForm from '../components/ReportForm';

function Report() {
    useEffect(() => {
        document.body.classList.add('report-bg');

        return () => {
            document.body.classList.remove('report-bg');
        };
    }, []);


    return (
        <div className="d-flex align-items-center justify-content-center vh-100 p-3">
            <ReportForm/>
        </div>
    );
}

export default Report;
