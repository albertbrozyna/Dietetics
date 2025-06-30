import React, {useEffect} from 'react';
import './addDiet.css';
import AddDietForm from './AddDietForm.jsx';

function AddDiet() {
    useEffect(() => {
        // Background
        document.body.classList.add('add-diet-bg');

        return () => {
            document.body.classList.remove('add-diet-bg');
        };
    }, []);


    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            {/*Using the same AddDietForm*/}
            <AddDietForm />
        </div>
    );
}

export default AddDiet;
