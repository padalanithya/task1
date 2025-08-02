import React, { useEffect, useState } from 'react';
import "./App.css";

const Employeetable = () => {
  const [employees, setEmployees] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    position: ""
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('employees')) || [];
    setEmployees(data);
  }, []);

  const handleDelete = (index) => {
    const newList = employees.filter((_, i) => i !== index);
    localStorage.setItem('employees', JSON.stringify(newList));
    setEmployees(newList);
  };

  const handleEditClick = (index) => {
    setEditIndex(index);
    setEditData(employees[index]);
  };

  const handleCancel = () => {
    setEditIndex(null);
    setEditData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      department: "",
      position: ""
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    const updatedList = [...employees];
    updatedList[editIndex] = editData;
    localStorage.setItem('employees', JSON.stringify(updatedList));
    setEmployees(updatedList);
    handleCancel();
  };

  return (
    <div className="table-container">
      <h2>Registered Employees</h2>
      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>First</th>
              <th>Last</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Position</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp, index) => (
              <tr key={index}>
                {editIndex === index ? (
                  <>
                    <td><input type="text" name="firstName" value={editData.firstName} onChange={handleInputChange} /></td>
                    <td><input type="text" name="lastName" value={editData.lastName} onChange={handleInputChange} /></td>
                    <td><input type="email" name="email" value={editData.email} onChange={handleInputChange} /></td>
                    <td><input type="text" name="phone" value={editData.phone} onChange={handleInputChange} /></td>
                    <td><input type="text" name="department" value={editData.department} onChange={handleInputChange} /></td>
                    <td><input type="text" name="position" value={editData.position} onChange={handleInputChange} /></td>
                    <td>
                      <button className="save-btn" onClick={handleSave}>Save</button>
                      <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{emp.firstName}</td>
                    <td>{emp.lastName}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.department}</td>
                    <td>{emp.position}</td>
                    <td>
                      <button className="edit-btn" onClick={() => handleEditClick(index)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(index)}>Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Employeetable;




