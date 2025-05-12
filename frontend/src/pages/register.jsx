import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import { API_BASE_URL } from "../config";
import theme from "../constans/theme";
import "bootstrap/dist/css/bootstrap.min.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = () => {
    navigate("/");
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const userData = {
      firstName: name,
      lastName,
      dateOfBirth,
      gender,
      email,
      role,
      password,
    };

    try {
      const response = await axios.post(`${API_BASE_URL}/register`, userData);
      if (response.status === 200) {
        setMessage("Registered successfully.");
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      setMessage("Error: " + (error.response ? error.response.data : error.message));
    }
  };

  return (
    <Container className="mt-5" style={{
      maxWidth: "600px",
      backgroundColor: "white",
      padding: "2rem",
      borderRadius: theme.borderRadius.regular,
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
      fontFamily: theme.fonts.body
    }}>
      <h2 className="text-center mb-4" style={{ color: theme.colors.primary_green }}>Register</h2>

      {message && <Alert variant="danger" className="text-center">{message}</Alert>}

      <Form onSubmit={handleRegister}>
        <Form.Group controlId="firstName" className="mb-3">
          <Form.Label>First Name</Form.Label>
          <Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </Form.Group>

        <Form.Group controlId="lastName" className="mb-3">
          <Form.Label>Last Name</Form.Label>
          <Form.Control type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
        </Form.Group>

        <Form.Group controlId="email" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </Form.Group>

        <Row>
          <Col>
            <Form.Group controlId="password" className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
          </Col>
          <Col>
            <Form.Group controlId="confirmPassword" className="mb-3">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group controlId="dob" className="mb-3">
          <Form.Label>Date of Birth</Form.Label>
          <Form.Control type="date" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} required />
        </Form.Group>

        <Form.Group controlId="gender" className="mb-3">
          <Form.Label>Gender</Form.Label>
          <Form.Select value={gender} onChange={(e) => setGender(e.target.value)} required>
            <option value="">Select</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </Form.Select>
        </Form.Group>

        <Form.Group controlId="role" className="mb-4">
          <Form.Label>Role</Form.Label>
          <Form.Control type="text" value={role} onChange={(e) => setRole(e.target.value)} required />
        </Form.Group>

        <Button variant="success" type="submit" className="w-100" style={{ backgroundColor: theme.colors.primary_green, border: "none" }}>
          Create Account
        </Button>
      </Form>

      <div className="text-center mt-4">
        <span>Already registered? </span>
        <Button variant="link" onClick={handleLogin} style={{ color: "red", textDecoration: "none" }}>
          Login
        </Button>
      </div>
    </Container>
  );
}

export default Register;
