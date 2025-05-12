import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // jeśli używasz routing

const TopBar = () => {
    return (
        <Navbar expand="lg" className="bg-white border-bottom w-100 m-0 p-0">
            <Navbar.Brand className='ms-4 ' style={{ fontSize: "3rem", fontWeight: "bold", fontStyle: "italic" }} as={Link} to="/">
                <span style={{ color: "#DA1B1B" }}>Dietetician</span>
                <span style={{ color: "#32B032" }}>+</span>
            </Navbar.Brand>

            <Nav className="ms-auto w-100" style={{ marginRight: "50px" }}>
                <Container fluid className="d-flex justify-content-end align-items-center w-100" style={{ height: '100px' }}>
                    <div className="w-25 d-flex justify-content-between">
                        <div className="d-flex gap-2 w-100">
                            <Button
                                variant="outline-primary"
                                style={{
                                    width: "100%",
                                    backgroundColor: "#D9D9D9",
                                    color: "#32B032",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    padding: "7px 0",
                                    borderColor: "black"
                                }}
                            >
                                Login
                            </Button>
                            <Button
                                variant="outline-primary"
                                style={{
                                    width: "100%",
                                    backgroundColor: "#32B032",
                                    color: "white",
                                    fontSize: "1rem",
                                    fontWeight: "bold",
                                    padding: "7px 0",
                                    borderColor: "black"
                                }}
                            >
                                Register
                            </Button>
                        </div>

                    </div>
                </Container>
            </Nav>
        </Navbar>
    );
};

export default TopBar;
