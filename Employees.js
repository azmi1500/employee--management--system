import React, { useState } from 'react';

const Employees = ({ employees, updateEmployees }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [newEmployee, setNewEmployee] = useState({
    name: '', email: '', role: '', branch: ''
  });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const employee = {
      id: employees.length + 1,
      ...newEmployee,
      status: 'online'
    };
    const updatedEmployees = [...employees, employee];
    updateEmployees(updatedEmployees); // 🔥 Central state update
    setNewEmployee({ name: '', email: '', role: '', branch: '' });
    setShowAddForm(false);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setNewEmployee({
      name: employee.name,
      email: employee.email,
      role: employee.role,
      branch: employee.branch
    });
    setShowAddForm(true);
  };

  const handleUpdateEmployee = (e) => {
    e.preventDefault();
    const updatedEmployees = employees.map(emp => 
      emp.id === editingEmployee.id 
        ? { ...emp, ...newEmployee }
        : emp
    );
    updateEmployees(updatedEmployees); // 🔥 Central state update
    setEditingEmployee(null);
    setNewEmployee({ name: '', email: '', role: '', branch: '' });
    setShowAddForm(false);
  };

  const handleDeleteEmployee = (id) => {
    const updatedEmployees = employees.filter(emp => emp.id !== id);
    updateEmployees(updatedEmployees); // 🔥 Central state update
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#1B5E20', margin: 0 }}>Employees Management</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          + Add Employee
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '2px solid #1B5E20'
        }}>
          <h3 style={{ color: '#1B5E20', marginBottom: '15px' }}>
            {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
          </h3>
          <form onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input
              type="text"
              placeholder="Full Name"
              value={newEmployee.name}
              onChange={(e) => setNewEmployee({...newEmployee, name: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newEmployee.email}
              onChange={(e) => setNewEmployee({...newEmployee, email: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <select
              value={newEmployee.role}
              onChange={(e) => setNewEmployee({...newEmployee, role: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            >
              <option value="">Select Role</option>
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Manager">Manager</option>
              <option value="HR">HR</option>
            </select>
            <select
              value={newEmployee.branch}
              onChange={(e) => setNewEmployee({...newEmployee, branch: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            >
              <option value="">Select Branch</option>
              <option value="Chennai">Chennai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
            </select>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ padding: '10px 20px', background: '#1B5E20', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                {editingEmployee ? 'Update Employee' : 'Add Employee'}
              </button>
              <button type="button" onClick={() => {
                setShowAddForm(false);
                setEditingEmployee(null);
                setNewEmployee({ name: '', email: '', role: '', branch: '' });
              }} style={{ padding: '10px 20px', background: '#666', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Employees Table */}
      <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#1B5E20', color: 'white' }}>
              <th style={{ padding: '15px', textAlign: 'left' }}>Employee</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Role</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Branch</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(employee => (
              <tr key={employee.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{employee.name}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{employee.email}</div>
                  </div>
                </td>
                <td style={{ padding: '15px' }}>{employee.role}</td>
                <td style={{ padding: '15px' }}>{employee.branch}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: employee.status === 'online' ? '#4CAF50' : '#ccc',
                    color: 'white'
                  }}>
                    {employee.status === 'online' ? 'Online' : 'Offline'}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <button 
                    onClick={() => handleEditEmployee(employee)}
                    style={{ 
                      marginRight: '8px', 
                      padding: '6px 12px', 
                      background: '#FFD700', 
                      color: '#333', 
                      border: 'none', 
                      borderRadius: '4px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteEmployee(employee.id)}
                    style={{ 
                      padding: '6px 12px', 
                      background: '#f44336', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Employees;