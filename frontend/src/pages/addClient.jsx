import React, { useState } from 'react';
import axios from 'axios';
import { DIETETIC_API } from "../constans/config.js";

export default function DieteticsClientManager() {
  const [formData, setFormData] = useState({
    dieteticId: '',
    clientEmail: '',
  });

  const [responseMsg, setResponseMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!formData.dieteticId || !formData.clientEmail) {
      alert('Both fields are required.');
      return;
    }

    try {
      const response = await axios.post(`${DIETETIC_API}/addclient`, null, {
        params: {
          dieteticId: formData.dieteticId,
          clientEmail: formData.clientEmail,
        },
        withCredentials: true, // Optional: if you're using cookies/auth
      });
      setResponseMsg(response.data.message);
    } catch (error) {
      setResponseMsg(error.response?.data?.message || 'An error occurred.');
    }


  }
  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Assign Client to Dietetic</h1>

      <input
        type="text"
        name="dieteticId"
        value={formData.dieteticId}
        onChange={handleChange}
        placeholder="Dietetic ID"
        className="w-full border p-2 mb-2 rounded"
      />
      <input
        type="email"
        name="clientEmail"
        value={formData.clientEmail}
        onChange={handleChange}
        placeholder="Client Email"
        className="w-full border p-2 mb-4 rounded"
      />
      <button
        onClick={handleSubmit}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        Add Client
      </button>

      {responseMsg && <p className="mt-4 text-center">{responseMsg}</p>}
    </div>
  );

import React from 'react';
import './addClient.css';
import AddClientForm from '../components/AddClientForm';

function AddClient() {
    return (
        <div className="d-flex align-items-center justify-content-center vh-100">
            <AddClientForm />
        </div>
    );
}

export default AddClient;