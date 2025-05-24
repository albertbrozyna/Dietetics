import React from 'react';
import { Card, Row, Col, Form, CloseButton } from 'react-bootstrap';
import colors from "../constans/colors.js";
import theme from "../constans/theme.js";
import {useNavigate} from "react-router-dom";

const ReportForm = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h1 style={{
                fontSize: '100px',
                fontWeight: 'bold',
                fontStyle: 'italic',
                color: colors.primary_red,
                fontFamily: theme.fonts.body,
                textAlign: 'center',
                paddingBottom: '20px'
            }}>
                Dietician<span style={{color: colors.primary_green, fontFamily: theme.fonts.body}}>+</span>
            </h1>

            <Card className="p-4 shadow card"
                  style={{
                      width: '100%',
                      maxWidth: '1000px',
                      borderRadius: '20px',
                      height: '500px',
                      maxHeight: '100%'
                  }}>
                <div className="d-flex justify-content-end">
                    <CloseButton onClick={() => navigate('/clientInfo')} className="bg-danger"/>
                </div>

                <h1 className="text-center mb-3" style={{color: colors.primary_green, fontSize: '50px'}}>Raports:</h1>
                <hr className="border-success"/>

                <Form>
                    <Row className="mb-3 text-center">
                        <Col md={4}>
                            <Form.Label className="w-100 text-center">Data:</Form.Label>
                            <Row>
                                <Col><Form.Control className="text-center" value="30" disabled/></Col>
                                <Col><Form.Control className="text-center" value="1999" disabled/></Col>
                                <Col><Form.Control className="text-center" value="October" disabled/></Col>
                            </Row>
                        </Col>
                        <Col md={4}>
                            <Form.Label className="w-100 text-center">Waga:</Form.Label>
                            <Form.Control className="text-center" value="96" disabled/>
                        </Col>
                        <Col md={4}>
                            <Form.Label className="w-100 text-center">Obwód brzucha:</Form.Label>
                            <Form.Control className="text-center" value="187" disabled/>
                        </Col>
                    </Row>

                    <Row className="mb-3 text-center">
                        <Col>
                            <Form.Label className="w-100 text-center">Obwód bicepsu:</Form.Label>
                            <Form.Control className="text-center" value="96" disabled/>
                        </Col>
                        <Col>
                            <Form.Label className="w-100 text-center">Obwód talii:</Form.Label>
                            <Form.Control className="text-center" value="187" disabled/>
                        </Col>
                        <Col>
                            <Form.Label className="w-100 text-center">Inny obwód:</Form.Label>
                            <Form.Control className="text-center" value="96" disabled/>
                        </Col>
                    </Row>

                    <Form.Group>
                        <Form.Label className="w-100 text-center">Dodatkowe informacje:</Form.Label>
                        <Form.Control as="textarea" rows={3} value="I don’t like you" disabled/>
                    </Form.Group>
                </Form>
            </Card>
        </div>
    );
};

export default ReportForm;
