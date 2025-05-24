import React, {useEffect} from 'react';
import './addDiet.css';
import AddDietForm from '../components/AddDietForm';

function AddDiet() {
    useEffect(() => {
        document.body.classList.add('add-diet-bg');

        return () => {
            document.body.classList.remove('add-diet-bg');
        };
    }, []);


    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <AddDietForm />
        </div>
    );
}

export default AddDiet;
