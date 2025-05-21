import React, { useEffect, useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import ClientCard from './ClientCard';
import colors from '../constans/colors';
import theme from '../constans/theme';
import axios from "axios";
import { DIETETIC_API } from "../constans/config.js";
import { useNavigate } from 'react-router-dom';

const ClientList = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState([]);
    const [selectedIdx, setSelectedIdx] = useState(null);
    const [dietitianId, setDietitianId] = useState(null)
    const [selectedClientId, setSelectedClientId] = useState(null);



    const handleAddClient = () => {
        navigate("/addclient")
    }


    const fetchClients = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            console.log(user);

            // Set dietitianId
            setDietitianId(user.id)

            const response = await axios.get(`${DIETETIC_API}/clients?dietitianId=${user.id}`, {
                withCredentials: true
            });

            console.log("Fetched clients:", response.data);
            setClients(response.data);
            console.log("Clients in state:", clients);

        } catch (error) {
            console.error("Error fetching clients:", error);
        }
    };

    useEffect(() => {   // Saves id when it changes
        if (selectedClientId !== null) {
            localStorage.setItem("selectedClient", JSON.stringify(selectedClientId));
        }
    }, [selectedClientId]);


    useEffect(() => {

        fetchClients();
    }, []);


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
                        onClick={() => {
                            setSelectedIdx(idx);
                            setSelectedClientId(client.id);
                            saveCurrentSelectedClientId() // save selected client ID here
                        }}
                        style={{ cursor: 'pointer' }}
                    >
                        <ClientCard
                            dietitianId={dietitianId}
                            clientid={client.id}
                            name={`${client.firstName} ${client.lastName}`}
                            age={client.age}
                            weight={client.weight == null ? "-" : client.weight}
                            height={client.height == null ? "-" : client.height}
                            selected={selectedIdx === idx}
                            refreshClients={fetchClients} // Function to refresh users after delete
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
                    onClick={handleAddClient}

                >
                    Add client
                </Button>
            </div>
        </Card>
    );
};

export default ClientList;
