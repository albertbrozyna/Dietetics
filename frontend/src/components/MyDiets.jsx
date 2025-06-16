import React, {useEffect} from 'react';
import '../pages/diets.css';
import PatternCard from './PatternCard';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import

const PatternList = () => {
    const navigate = useNavigate();


    const dietApi = axios.create({
        baseURL:
        timeout:5000
    })


    const handleAdd = () => {
        navigate("/addDiet");
    };

    useEffect(() => {

    }, []);


    return (
        <div className="justify-content-center">
            <div className="pattern-header">
                <h3 className="card-title">
                    Diets <span>and patterns:</span>
                </h3>
                <div className="custom-line"></div>
            </div>

            <div className="pattern-list-scrollable">
                {patterns.map((pattern, idx) => (
                    <PatternCard key={idx} duration={pattern.duration} name={pattern.name}/>
                ))}
            </div>

            <button className="add-pattern-button" type="button" onClick={handleAdd}>Add pattern</button>
        </div>
    );
};

export default PatternList;
