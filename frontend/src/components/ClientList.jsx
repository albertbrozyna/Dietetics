import React, { useEffect, useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import ClientCard from './ClientCard';
import colors from '../constans/colors';
import theme from '../constans/theme';
import axios from "axios";
import { API_BASE_URL } from "../config.js";
import {useNavigate} from "react-router-dom";

const ClientList = () => {
    const [clients, setClients] = useState([]);
    const [selectedIdx, setSelectedIdx] = useState(null);
    const navigate = useNavigate();

    const handleAddClient = () => {
        navigate("/addClient");
    };

    useEffect(() => {
        const fetchClients = async () => {
            try {
                const user = JSON.parse(localStorage.getItem('user'));
                console.log(user);

                const response = await axios.get(`${API_BASE_URL}/clients?dietitianId=${user.id}`, {
                    withCredentials: true
                });

                console.log("Fetched clients:", response.data);
                setClients(response.data);
                console.log("Clients in state:", clients);

            } catch (error) {
                console.error("Error fetching clients:", error);
            }
        };

        fetchClients();
    }, []);

    const calculateAge = (dobString) => {
        const dob = new Date(dobString);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const monthDiff = today.getMonth() - dob.getMonth();
        if (
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < dob.getDate())
        ) {
            age--;
        }
        return age;
    };

    return (
        <Card
            className="client-card d-flex flex-column shadow-lg text-center p-5"
            style={{
                width: '100%',
                maxWidth: '900px',
                height: '790px',
                overflow: 'hidden'
            }}
        >
            <h3
                className="mb-4"
                style={{
                    color: colors.primary_green,
                    fontFamily: theme.fonts.heading,
                    fontSize: theme.fontSizes.huge,
                    fontWeight: 500
                }}
            >
                Choose client
            </h3>

            <div
                className="d-flex flex-column gap-2 mb-4"
                style={{
                    overflowY: 'auto',
                    flexGrow: 1,
                    minHeight: 0
                }}
            >
                {clients.map((client, idx) => (
                    <div
                        key={idx}
                        onClick={() => setSelectedIdx(idx)}
                        style={{ cursor: 'pointer' }}
                    >
                        <ClientCard
                            name={`${client.firstName} ${client.lastName}`}
                            age={calculateAge(client.dateOfBirth)}
                            weight={client.weight == null ? "-" : client.weight}
                            height={client.height == null ? "-" : client.height}
                            selected={selectedIdx === idx}
                        />
                    </div>
                ))}
            </div>

            <div className="mt-3 d-flex justify-content-center">
                <Button
                    onClick={handleAddClient}
                    variant="success"
                    className="px-5 py-3"
                    style={{
                        fontWeight: '600',
                        fontSize: theme.fontSizes.large,
                        fontFamily: theme.fonts.body
                    }}
                >
                    Add client
                </Button>
            </div>
        </Card>
    );
};

export default ClientList;
