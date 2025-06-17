import React, {useEffect, useState} from 'react';
import '../pages/diets.css';
import PatternCard from './PatternCard';
import {useNavigate} from "react-router-dom";
import axios from "axios";
import {DIET_API} from "../constans/config.js";



const PublicDiets = () => {
    const navigate = useNavigate();
    const [publicDiets,setPublicDiets] = useState(null);

    const handleAdd = () => {
        navigate("/addDiet");
    };

    const dieteticApi = axios.create({
        baseURL:DIET_API,
        timeout:5000
    });

    useEffect(() => {
        const fetchDiets = async () => {
            try {
                // Fetch dietitian id from cookie
                const user = JSON.parse(localStorage.getItem('user'));
                // Fetch public diets except my
                const pubDiets = await dieteticApi.get("/public-except-my", {
                    params: {
                        dietitianID: user.id
                    }
                })

                setPublicDiets(pubDiets);
                // Fetch my diets
            } catch (error) {
                console.error("Error fetching diets", error);
            }
        }
        fetchDiets()

        }, []);


    return (
        <div className="right-centered-card">
            <div className="pattern-header">
                <h3 className="card-title">
                    Diets <span>and patterns:</span>
                </h3>
                <div className="custom-line"></div>
            </div>

            <div className="pattern-list-scrollable">
                {publicDiets?.data?.length > 0 ? (
                    publicDiets.data.map((pattern, idx) => (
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

export default PublicDiets;
