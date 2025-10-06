import React, { useState, useEffect } from 'react';

const Overview = ({ employees = [], customers = [], projects = [] }) => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalProjects: 0,
    totalCustomers: 0,
    onlineEmployees: 0
  });

  useEffect(() => {
    setStats({
      totalEmployees: employees.length,
      totalProjects: projects.length,
      totalCustomers: customers.length,
      onlineEmployees: employees.filter(emp => emp.status === 'online').length
    });
  }, [employees, customers, projects]);

  return (
    <div>
      <h2 style={{ 
        color: '#1B5E20',
        marginBottom: '30px',
        fontSize: '24px'
      }}>
        Dashboard Overview
      </h2>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '2px solid #1B5E20'
        }}>
          <h3 style={{ 
            margin: '0 0 8px 0',
            color: '#666',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            Total Employees
          </h3>
          <div style={{ 
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#1B5E20',
            marginBottom: '5px'
          }}>
            {stats.totalEmployees}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#888',
            fontWeight: '500'
          }}>
            {stats.onlineEmployees} online
          </div>
        </div>
        
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '2px solid #4CAF50'
        }}>
          <h3 style={{ 
            margin: '0 0 8px 0',
            color: '#666',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            Total Projects
          </h3>
          <div style={{ 
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#4CAF50',
            marginBottom: '5px'
          }}>
            {stats.totalProjects}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#888',
            fontWeight: '500'
          }}>
            {projects.filter(p => p.status === 'In Progress').length} in progress
          </div>
        </div>
        
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '2px solid #FFD700'
        }}>
          <h3 style={{ 
            margin: '0 0 8px 0',
            color: '#666',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            Total Customers
          </h3>
          <div style={{ 
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#FFD700',
            marginBottom: '5px'
          }}>
            {stats.totalCustomers}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#888',
            fontWeight: '500'
          }}>
            {customers.filter(c => c.status === 'Running').length} running
          </div>
        </div>
        
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          border: '2px solid #424242'
        }}>
          <h3 style={{ 
            margin: '0 0 8px 0',
            color: '#666',
            fontSize: '14px',
            fontWeight: '600',
            textTransform: 'uppercase'
          }}>
            Active Now
          </h3>
          <div style={{ 
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#424242',
            marginBottom: '5px'
          }}>
            {stats.onlineEmployees}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#888',
            fontWeight: '500'
          }}>
            Employees working
          </div>
        </div>
      </div>

      {/* Employee Live Status */}
      <div style={{
        background: '#f8f9fa',
        borderRadius: '12px',
        padding: '25px',
        border: '1px solid #e9ecef'
      }}>
        <h3 style={{ 
          margin: '0 0 20px 0',
          color: '#1B5E20',
          fontSize: '20px'
        }}>
          Employee Live Status
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '15px'
        }}>
          {employees.map(employee => (
            <div
              key={employee.id}
              style={{
                background: 'white',
                padding: '15px',
                borderRadius: '10px',
                border: `2px solid ${employee.status === 'online' ? '#4CAF50' : '#ccc'}`,
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                transition: 'all 0.3s ease'
              }}
            >
              <div style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: employee.status === 'online' ? '#4CAF50' : '#ccc'
              }}></div>
              
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: 'bold',
                  color: '#333',
                  marginBottom: '4px'
                }}>
                  {employee.name}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: '#666'
                }}>
                  {employee.role} • {employee.branch}
                </div>
              </div>
              
              <div style={{
                fontSize: '11px',
                color: '#888',
                textAlign: 'right'
              }}>
                {employee.status === 'online' ? 'Active' : 'Inactive'}
                <br />
                {employee.status === 'online' ? 'Just now' : '2 hours ago'}
              </div>
            </div>
          ))}
        </div>
        
        {employees.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#666'
          }}>
            No employees found
          </div>
        )}
      </div>
    </div>
  );
};

export default Overview;