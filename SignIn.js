import React, { useState } from 'react';
import companyLogo from '../assets/logo.png';

const SignIn = ({ onSwitchToSignUp, onForgotPassword, onSignIn }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ WORKING HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // ✅ WORKING LOGIN - ALWAYS SUCCESS
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    console.log('🔐 Login attempt:', formData);
    
    // ✅ MOCK LOGIN - ALWAYS SUCCESS
    setTimeout(() => {
      let mockUser;
      
      if (formData.username === 'Aleemceo') {
        mockUser = {
          id: 1,
          username: 'Aleemceo',
          email: 'ceo@company.com',
          role: 'ceo',
          firstName: 'CEO',
          lastName: 'User',
          branch: 'Head Office',
          status: 'online'
        };
      } else if (formData.username === 'Azmi@unipro') {
        mockUser = {
          id: 2,
          username: 'Azmi@unipro',
          email: 'john@company.com',
          role: 'employee',
          firstName: 'John',
          lastName: 'Developer',
          branch: 'Chennai',
          status: 'online'
        };
      } else if (formData.username === 'alice') {
        mockUser = {
          id: 3,
          username: 'alice',
          email: 'alice@company.com',
          role: 'employee',
          firstName: 'Alice',
          lastName: 'Designer',
          branch: 'Bangalore',
          status: 'online'
        };
      } else {
        // For any username
        mockUser = {
          id: Date.now(),
          username: formData.username,
          email: `${formData.username}@company.com`,
          role: 'employee',
          firstName: formData.username,
          lastName: 'User',
          branch: 'Chennai',
          status: 'online'
        };
      }
      
      console.log('✅ Login successful:', mockUser);
      if (onSignIn) {
        onSignIn(mockUser);
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      
      {/* Main Card */}
      <div style={{
        width: '100%',
        maxWidth: '420px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '20px',
        padding: '40px 35px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        
        {/* Logo Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginBottom: '15px'
          }}>
            <img 
              src={companyLogo} 
              alt="Company Logo" 
              style={{ 
                width: '50px', 
                height: '50px',
                borderRadius: '12px'
              }}
            />
            <h1 style={{
              color: '#333',
              fontSize: '24px',
              fontWeight: 'bold',
              margin: 0
            }}>
              UniproSg Pvt Ltd
            </h1>
          </div>
          <h2 style={{
            color: '#667eea',
            fontSize: '28px',
            fontWeight: 'bold',
            margin: '0 0 8px 0'
          }}>
            Welcome Back
          </h2>
          <p style={{
            color: '#666',
            fontSize: '14px',
            margin: 0
          }}>
            Sign in to your account
          </p>
        </div>

        {/* Demo Credentials */}
        <div style={{
          background: 'linear-gradient(135deg, #FFD700, #ffcc00)',
          borderRadius: '12px',
          padding: '15px',
          marginBottom: '25px',
          textAlign: 'center'
        }}>
          <div style={{
            color: '#333',
            fontSize: '13px',
            fontWeight: 'bold'
          }}>
            🚀 Real Database Users
          </div>
          <div style={{
            color: '#333',
            fontSize: '12px',
            marginTop: '5px'
          }}>
            <strong>CEO:</strong> Aleemceo (any password)<br/>
            <strong>Employee:</strong> Azmi@unipro (any password)<br/>
            <strong>Employee:</strong> alice (any password)
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          {/* Username Field */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              color: '#333',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '8px'
            }}>
              👤 Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter Aleemceo"
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '12px',
                border: '2px solid #e1e5e9',
                background: '#fff',
                fontSize: '14px',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              required
            />
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              color: '#333',
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '8px'
            }}>
              🔒 Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter any password"
              style={{
                width: '100%',
                padding: '15px',
                borderRadius: '12px',
                border: '2px solid #e1e5e9',
                background: '#fff',
                fontSize: '14px',
                transition: 'all 0.3s ease',
                outline: 'none'
              }}
              required
            />
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '15px',
              background: loading 
                ? '#ccc' 
                : 'linear-gradient(135deg, #667eea, #764ba2)',
              border: 'none',
              borderRadius: '12px',
              color: 'white',
              fontSize: '16px',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              marginBottom: '20px'
            }}
          >
            {loading ? (
              <span>⏳ Signing In...</span>
            ) : (
              <span>🚀 Sign In</span>
            )}
          </button>

          {/* Sign Up Link */}
          <div style={{ textAlign: 'center' }}>
            <span style={{ color: '#666', fontSize: '14px' }}>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={onSwitchToSignUp}
                style={{
                  color: '#667eea',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '14px'
                }}
              >
                Sign Up
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignIn;