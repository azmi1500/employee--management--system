import React, { useState } from 'react';
import '../styles/colors.css';
import companyLogo from '../assets/logo.png';
const SignUp = ({ onSwitchToSignIn }) => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    
    // Step 2: Password
    password: '',
    confirmPassword: '',
    
    // Step 3: Employee Details
    mobileNumber: '',
    role: '',
    branch: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 // Add this to SignUp.js handleSubmit
const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (step < 3) {
    setStep(step + 1);
    return;
  }

  // ✅ REAL API CALL
  try {
    const response = await fetch('http://localhost:5000/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    const data = await response.json();
    
    if (data.success) {
      alert('Registration Successful! Please sign in.');
      onSwitchToSignIn();
    } else {
      alert(data.error || 'Registration failed');
    }
  } catch (error) {
    console.error('SignUp error:', error);
    alert('Registration failed. Please try again.');
  }
};
  const containerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #424242 0%, #1B5E20 100%)'
  };

  const logoStyle = {
    position: 'absolute',
    top: '24px',
    left: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  };

  const progressStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '32px',
    position: 'relative'
  };

  const progressStepStyle = (stepNumber) => ({
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    backgroundColor: step >= stepNumber ? '#4CAF50' : '#424242',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: 'bold',
    border: step >= stepNumber ? '2px solid #FFD700' : '2px solid #666'
  });

   return (
    <div style={containerStyle}>
      {/* ✅ UPDATED COMPANY LOGO WITH IMAGE */}
      <div style={logoStyle}>
        <img 
          src={companyLogo} 
          alt="Company Logo" 
          style={{ 
            width: '48px', 
            height: '48px',
            borderRadius: '8px',
            objectFit: 'contain'
          }}
        />
        <h1 style={{ color: 'white', fontSize: '24px', fontWeight: 'bold' }}>
          UniproSg Pvt Ltd
        </h1>
      </div>


      {/* SignUp Form */}
      <div className="glass-container" style={{ width: '450px' }}>
        <h2 style={{ 
          fontSize: '28px', 
          fontWeight: 'bold', 
          textAlign: 'center', 
          color: 'white', 
          marginBottom: '24px' 
        }}>
          Create Account
        </h2>

        {/* Progress Bar */}
        <div style={progressStyle}>
          <div style={progressStepStyle(1)}>1</div>
          <div style={progressStepStyle(2)}>2</div>
          <div style={progressStepStyle(3)}>3</div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder="Enter first name"
                    required
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder="Enter last name"
                    required
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="glass-input"
                  placeholder="Choose username"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="glass-input"
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Password */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder="Enter password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#FFD700',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Confirm Password *
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="glass-input"
                    placeholder="Confirm password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: 'absolute',
                      right: '12px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#FFD700',
                      cursor: 'pointer'
                    }}
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword && (
                <div style={{ color: '#ff6b6b', fontSize: '14px', textAlign: 'center' }}>
                  Passwords do not match!
                </div>
              )}
            </div>
          )}

          {/* Step 3: Employee Details */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  className="glass-input"
                  placeholder="Enter mobile number"
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Role *
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="glass-input"
                  required
                  style={{ color: formData.role ? 'white' : 'rgba(255,255,255,0.7)' }}
                >
                  <option value="">Select your role</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="manager">Manager</option>
                  <option value="hr">HR</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', color: 'white', fontSize: '14px', fontWeight: '500', marginBottom: '8px' }}>
                  Branch *
                </label>
                <select
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className="glass-input"
                  required
                  style={{ color: formData.branch ? 'white' : 'rgba(255,255,255,0.7)' }}
                >
                  <option value="">Select branch</option>
                  <option value="chennai">Chennai</option>
                  <option value="bangalore">Bangalore</option>
                  <option value="mumbai">Mumbai</option>
                  <option value="delhi">Delhi</option>
                  <option value="hyderabad">Hyderabad</option>
                </select>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                style={{
                  flex: 1,
                  padding: '12px',
                  backgroundColor: 'transparent',
                  border: '2px solid #FFD700',
                  borderRadius: '10px',
                  color: '#FFD700',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = '#FFD700';
                  e.target.style.color = 'white';
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = '#FFD700';
                }}
              >
                Back
              </button>
            )}

            <button
              type="submit"
              className="glass-button"
              style={{ 
                flex: 1,
                opacity: (step === 2 && formData.password !== formData.confirmPassword) ? 0.6 : 1
              }}
              disabled={step === 2 && formData.password !== formData.confirmPassword}
            >
              {step === 3 ? 'Complete Registration' : 'Next Step'}
            </button>
          </div>

          {/* Cancel Button */}
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <button
              type="button"
              onClick={onSwitchToSignIn}
              style={{
                color: '#FFD700',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
                textDecoration: 'underline'
              }}
            >
              Cancel Registration
            </button>
          </div>

          {/* Already have account */}
          <div style={{ textAlign: 'center', marginTop: '16px' }}>
            <span style={{ color: 'white', fontSize: '14px' }}>
              Already have an account?{' '}
              <button
                type="button"
                onClick={onSwitchToSignIn}
                style={{ 
                  color: '#FFD700', 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Sign In
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;