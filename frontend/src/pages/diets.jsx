import React, {useEffect} from 'react';
import './diets.css';
import TopNavbar from '../components/Navbar';
import PatternList from '../components/PatternList';

function Diets() {
    useEffect(() => {
        document.body.classList.add('diets-bg');

        return () => {
            document.body.classList.remove('diets-bg');
        };
    }, []);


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
