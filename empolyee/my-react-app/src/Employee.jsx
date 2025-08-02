import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./App";

const Employee = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', department: '', position: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const existingData = JSON.parse(localStorage.getItem('employees')) || [];
    localStorage.setItem('employees', JSON.stringify([...existingData, formData]));
    navigate('/employees');
  };

  return (
    <div className="form-container">
      <h2>Employee Registration</h2>
      <form onSubmit={handleSubmit}>
        {['firstName', 'lastName', 'email', 'phone', 'department', 'position'].map((field) => (
          <div className="form-group" key={field}>
            <label>{field.replace(/^\w/, c => c.toUpperCase())}</label>
            <input
              type={field === 'email' ? 'email' : 'text'}
              name={field}
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Employee;
