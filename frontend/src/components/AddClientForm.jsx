import React, { useState ,useEffect} from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import {Await, useNavigate} from "react-router-dom";
import axios from 'axios';
import {DIETETIC_API} from "../constans/config.js";

const AddClientForm = () => {
    const [userId, setUserId] = useState(null);

  useEffect(() => { // On start read user id
    const user = JSON.parse(localStorage.getItem('user'));
        setUserId(user); // Dietetic id
    }, []);

  const [formData] = useState({
    dieteticId: '',
    clientEmail: '',
  });

  const [responseMsg, setResponseMsg] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async () => {
//     if (!formData.dieteticId || !formData.clientEmail) {
//       alert('Both fields are required.');
//       return;
//     }

//     try {
//       const response = await axios.post(`${DIETETIC_API}/addclient`, null, {
//         params: {
//           dieteticId: formData.dieteticId,
//           clientEmail: formData.clientEmail,
//         },
//         withCredentials: true, // Optional: if you're using cookies/auth
//       });
//       setResponseMsg(response.data.message);
//     } catch (error) {
//       setResponseMsg(error.response?.data?.message || 'An error occurred.');
//     }


//   }

    const [email, setEmail] = useState(null);
    const [error, setError] = useState(false);
    const navigate = useNavigate();
    
    const handleAdd = async () => {
       try {
      const response = await axios.post(`${DIETETIC_API}/addclient`, null, {
        params: {
          dieteticId: formData.dieteticId,
          clientEmail: formData.clientEmail,
        },
        withCredentials: true, // Optional: if you're using cookies/auth
      });
           setError(response.data.message);
    } catch (error) {
           setError(error.response?.data?.message || 'An error occurred.');
    }
    };

    const handleCancel = () => {
        navigate("/changeClient");
    };

    return (
        <Card className="p-5 text-center shadow-sm" style={{ minWidth: '500px', maxHeight: '500px', margin: 'auto' }}>
            <h1 className="text-danger fw-bold">Dietician<span className="text-success">+</span></h1>
            <h3 className="text-success mt-3">Add new client</h3>

            <Form className="mt-4">
                <Form.Group controlId="formEmail">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                        type="email"
                        value={email}
                        isInvalid={error}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    {error && (
                        <Form.Control.Feedback type="invalid">
                            Client doesn’t exists
                        </Form.Control.Feedback>
                    )}
                </Form.Group>

                <div className="d-grid gap-2 mt-4">
                    <Button
                        onClick={handleAdd}
                        variant="success"
                        size="lg">
                        Add
                    </Button>
                    <Button
                        onClick={handleCancel}
                        variant="danger"
                        size="lg">
                        Cancel
                    </Button>
                </div>
            </Form>
        </Card>
    );
};

export default AddClientForm;
