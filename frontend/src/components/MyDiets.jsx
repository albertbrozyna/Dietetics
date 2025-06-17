import React, {useEffect, useState} from 'react';
import '../pages/diets.css';
import PatternCard from './PatternCard';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import  {DIET_API }from '../constans/config.js'

const MyDiets = () => {
    const navigate = useNavigate();
    const [myPrivateDiets,setMyPrivateDiets] = useState(null);

    const dieteticApi = axios.create({
        baseURL:DIET_API,
        timeout:5000
    });

    const handleAdd = () => {
        navigate("/addDiet");
    };

    useEffect(() => {
        const fetchDiets = async () => {
            try {
                // Fetch dietitian id from cookie
                const user = JSON.parse(localStorage.getItem('user'));

                // Fetch my diets
                const myDiets = await dieteticApi.get("/public-except-my", {
                    params: {
                        dietitianID: user.id
                    }
                });

                setMyPrivateDiets(myDiets);
            } catch (error) {
                console.error("Error fetching diets", error);
            }
        }
        fetchDiets();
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
                {myPrivateDiets?.data?.length > 0 ? (
                    myPrivateDiets.data.map((pattern, idx) => (
                        <PatternCard key={idx} duration={pattern.duration} name={pattern.name} />
                    ))
                ) : (
                    <p>No diets available.</p>
                )}
            </div>

            <button className="add-pattern-button" type="button" onClick={handleAdd}>Add pattern</button>
        </div>
    );
};

export default MyDiets;
