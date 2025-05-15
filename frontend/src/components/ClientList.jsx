import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import ClientCard from './ClientCard';
import colors from '../constans/colors';
import theme from '../constans/theme';

const clients = [
    { name: 'Jan Nowak', age: 22, weight: 80, height: 168 },
    { name: 'Katarzyna Wiśniewska', age: 30, weight: 65, height: 172 },
    { name: 'Tomasz Zieliński', age: 27, weight: 90, height: 183 },
    { name: 'Anna Kowalska', age: 40, weight: 70, height: 165 },
    { name: 'Marek Nowicki', age: 45, weight: 85, height: 178 },
    { name: 'Karolina Lewandowska', age: 23, weight: 60, height: 160 },
    { name: 'Piotr Bąk', age: 35, weight: 88, height: 180 }
];

const ClientList = () => {
    const [selectedIdx, setSelectedIdx] = useState(null);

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
                            name={client.name}
                            age={client.age}
                            weight={client.weight}
                            height={client.height}
                            selected={selectedIdx === idx}
                        />
                    </div>
                ))}
            </div>

            <div className="mt-3 d-flex justify-content-center">
                <Button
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
