// components/Employee_Dashboard/EmpProfile.js
import React, { useState } from 'react';

const EmpProfile = ({ user, updateEmployees, employees }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user.firstName || '',
    lastName: user.lastName || '',
    email: user.email || '',
    mobileNumber: user.mobileNumber || '',
    branch: user.branch || ''
  });

  const handleEditToggle = () => {
    if (isEditing) {
      // Save changes
      updateEmployees(employees.map(emp => 
        emp.id === user.id 
          ? { ...emp, ...formData, fullName: `${formData.firstName} ${formData.lastName}` }
          : emp
      ));
    }
    setIsEditing(!isEditing);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#667eea', margin: 0 }}>My Profile</h2>
        <button 
          onClick={handleEditToggle}
          style={{
            padding: '10px 20px',
            background: isEditing 
              ? 'linear-gradient(135deg, #4CAF50, #45a049)' 
              : 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          {isEditing ? '💾 Save Changes' : '✏️ Edit Profile'}
        </button>
      </div>

      {/* Profile Card */}
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        {/* Profile Header */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '32px',
            color: 'white',
            fontWeight: 'bold',
            margin: '0 auto 15px'
          }}>
            {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
          </div>
          <h3 style={{ margin: '0 0 5px 0', color: '#333' }}>
            {user.firstName} {user.lastName}
          </h3>
          <p style={{ margin: 0, color: '#666' }}>{user.role} • {user.branch}</p>
        </div>

        {/* Profile Form */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', color: '#666', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
              First Name
            </label>
            {isEditing ? (
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                style={{ 
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              />
            ) : (
              <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', color: '#333' }}>
                {user.firstName}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', color: '#666', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
              Last Name
            </label>
            {isEditing ? (
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                style={{ 
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              />
            ) : (
              <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', color: '#333' }}>
                {user.lastName}
              </div>
            )}
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', color: '#666', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                style={{ 
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              />
            ) : (
              <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', color: '#333' }}>
                {user.email}
              </div>
            )}
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', color: '#666', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
              Mobile Number
            </label>
            {isEditing ? (
              <input
                type="tel"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                style={{ 
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              />
            ) : (
              <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', color: '#333' }}>
                {user.mobileNumber || 'Not set'}
              </div>
            )}
          </div>

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', color: '#666', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
              Branch
            </label>
            {isEditing ? (
              <select
                name="branch"
                value={formData.branch}
                onChange={handleChange}
                style={{ 
                  width: '100%',
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  fontSize: '16px'
                }}
              >
                <option value="Chennai">Chennai</option>
                <option value="Bangalore">Bangalore</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
              </select>
            ) : (
              <div style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', color: '#333' }}>
                {user.branch}
              </div>
            )}
          </div>
        </div>

        {/* Additional Info */}
        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
          <h4 style={{ color: '#667eea', marginBottom: '15px' }}>Additional Information</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', fontSize: '14px' }}>
            <div>
              <strong>Employee ID:</strong> {user.id}
            </div>
            <div>
              <strong>Role:</strong> {user.role}
            </div>
            <div>
              <strong>Status:</strong> 
              <span style={{
                padding: '2px 8px',
                borderRadius: '12px',
                fontSize: '12px',
                fontWeight: 'bold',
                background: user.status === 'online' ? '#4CAF50' : '#ccc',
                color: 'white',
                marginLeft: '8px'
              }}>
                {user.status === 'online' ? 'Online' : 'Offline'}
              </span>
            </div>
            <div>
              <strong>Member Since:</strong> {new Date().toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmpProfile;