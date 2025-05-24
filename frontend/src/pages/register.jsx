import {useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";
import { API_BASE_URL } from "../constans/config";
import theme from "../constans/theme";
import "bootstrap/dist/css/bootstrap.min.css";
import SignupForm from "../features/auth/SignupForm";
import CreateAccountInfo from "../features/auth/CreateAccountInfo";
import TopLoginRegisterBar from "../components/TopLoginRegisterBar"
import '../pages/register.css';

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
        Alert
        setMessage("Registered successfully.");
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
    } catch (error) {
      setMessage("Error: " + (error.response ? error.response.data : error.message));
    }
  };

  useEffect(() => {
    document.body.classList.add('register-bg');

    return () => {
      document.body.classList.remove('register-bg');
    };
  }, []);


  return (
    <>
      <TopLoginRegisterBar activeButton={"Register"}/>
      <Container className="register-container">
        <Row>
          <Col md={6}><SignupForm /></Col>
          <Col md={6}><CreateAccountInfo /></Col>
        </Row>
      </Container>
    </>
  );

}

export default Register;
