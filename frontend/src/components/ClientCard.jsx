import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import { PersonFill, Trash } from 'react-bootstrap-icons';
import colors from '../constans/colors.js';
import theme from "../constans/theme.js";

const ClientCard = ({ name, age, weight, height, selected }) => {
    return (
        <>
            <Card
                className="client-card px-4 py-3 mb-3 shadow-sm"
                style={{
                    backgroundColor: colors.lightGray,
                    borderRadius: '16px',
                    border: selected ? '2px solid #32B032' : '1px solid black',
                    maxWidth: '900px',
                    margin: '0 auto',
                    width: '100%',
                    transition: 'border 0.2s ease-in-out',
                }}
            >
                <div
                    className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3"
                    style={{
                        minWidth: '600px',
                        width: '100%',
                    }}
                >
                    <div className="user-icon d-flex align-items-center justify-content-center flex-shrink-0">
                        <PersonFill size={30} />
                    </div>

                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center w-100">
                        <div
                            className="client-name mb-2 mb-md-0 me-md-5"
                            style={{
                                fontSize: theme.fontSizes.large,
                                fontFamily: theme.fonts.body,
                            }}
                        >
                            <strong>{name}</strong>
                        </div>
                        <div
                            className="client-data text-start"
                            style={{
                                fontSize: theme.fontSizes.base,
                                fontFamily: theme.fonts.body,
                                fontWeight: 500,
                                color: 'black',
                            }}
                        >
                            <div>Age: <span style={{ fontWeight: 600 }}>{age}</span></div>
                            <div>Weight: <span style={{ fontWeight: 600 }}>{weight} kg</span></div>
                            <div>Height: <span style={{ fontWeight: 600 }}>{height} cm</span></div>
                        </div>
                    </div>

                    <div className="flex-shrink-0">
                        <Button variant="link" className="p-0">
                            <Trash size={30} color="#DA1B1B" />
                        </Button>
                    </div>
                </div>
            </Card>

            <style>{`
        .user-icon {
          width: 40px;
          height: 40px;
          background-color: white;
          border-radius: 50%;
          border: 1px solid black;
        }
      `}</style>
        </>
    );
};

export default ClientCard;
