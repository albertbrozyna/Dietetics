import React, {useEffect} from 'react';
import './dietsModifyDiet.css';
import AddPatternForm from '../components/AddPatternForm';

function DietsModifyDiet( {pattern}) {
    useEffect(() => {
        document.body.classList.add('diets-modify-diets-bg');

        return () => {
            document.body.classList.remove('diets-modify-diets-bg');
        };
    }, []);


    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <AddPatternForm pattern={pattern}/>
        </div>
    );
}

export default DietsModifyDiet;
