import React, {useEffect} from 'react';
import './modifyDiet.css';
import EditMealForm from '../components/EditMealForm';

function ModifyDiet() {
    useEffect(() => {
        document.body.classList.add('modify-diet-bg');

        return () => {
            document.body.classList.remove('modify-diet-bg');
        };
    }, []);

    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <EditMealForm />
        </div>
    );
}

export default ModifyDiet;
