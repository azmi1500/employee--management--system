// components/ForgotPassword.js
import React, { useState } from 'react';

const ForgotPassword = ({ onClose, onSwitchToSignIn }) => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!email) {
            setMessage('Please enter your email address');
            setIsSuccess(false);
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            // Simulate API call - Replace with actual backend API
            console.log('Sending reset link to:', email);
            
            // Mock API response
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Simulate successful response
            const mockResponse = {
                success: true,
                message: 'Password reset link has been sent to your email.'
            };
            
            if (mockResponse.success) {
                setIsSuccess(true);
                setMessage(mockResponse.message);
                
               
                const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                });
                const data = await response.json();
                
            }
        } catch (error) {
            console.error('Error:', error);
            setIsSuccess(false);
            setMessage('Failed to send reset link. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setEmail('');
        setMessage('');
        setIsSuccess(false);
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
            backdropFilter: 'blur(5px)'
        }}>
            <div className="glass-container" style={{ 
                width: '100%',
                maxWidth: '450px',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9))',
                border: '1px solid rgba(255,255,255,0.2)',
                position: 'relative'
            }}>
                {/* Close Button */}
                <button 
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px',
                        background: 'rgba(255,255,255,0.1)',
                        border: 'none',
                        color: 'white',
                        fontSize: '20px',
                        cursor: 'pointer',
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    ✕
                </button>

                <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px' }}>🔒</div>
                    <h3 style={{ 
                        color: 'white', 
                        margin: 0,
                        fontSize: '24px',
                        fontWeight: 'bold'
                    }}>
                        Forgot Password
                    </h3>
                </div>

                {!isSuccess ? (
                    <>
                        <p style={{ 
                            color: 'rgba(255,255,255,0.9)', 
                            marginBottom: '25px',
                            lineHeight: '1.5',
                            textAlign: 'center',
                            fontSize: '14px'
                        }}>
                            Enter your email address and we'll send you a link to reset your password.
                        </p>
                        
                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: '20px' }}>
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{ 
                                        width: '100%',
                                        padding: '15px',
                                        borderRadius: '10px',
                                        border: '1px solid rgba(255,255,255,0.3)',
                                        background: 'rgba(255,255,255,0.1)',
                                        color: 'white',
                                        fontSize: '16px',
                                        backdropFilter: 'blur(10px)'
                                    }}
                                    required
                                />
                            </div>

                            {message && (
                                <div style={{
                                    padding: '12px',
                                    background: isSuccess ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 215, 0, 0.2)',
                                    border: `1px solid ${isSuccess ? '#4CAF50' : '#FFD700'}`,
                                    borderRadius: '8px',
                                    color: isSuccess ? '#4CAF50' : '#FFD700',
                                    marginBottom: '15px',
                                    fontSize: '14px',
                                    textAlign: 'center'
                                }}>
                                    {message}
                                </div>
                            )}

                            <button 
                                type="submit"
                                disabled={loading}
                                style={{
                                    width: '100%',
                                    padding: '15px',
                                    background: loading 
                                        ? 'rgba(255,255,255,0.3)' 
                                        : 'linear-gradient(135deg, #FFD700, #ffcc00)',
                                    border: 'none',
                                    borderRadius: '10px',
                                    color: loading ? 'rgba(255,255,255,0.7)' : '#333',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    cursor: loading ? 'not-allowed' : 'pointer',
                                    marginBottom: '15px',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    if (!loading) {
                                        e.target.style.transform = 'translateY(-2px)';
                                        e.target.style.boxShadow = '0 5px 15px rgba(255, 215, 0, 0.4)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (!loading) {
                                        e.target.style.transform = 'translateY(0)';
                                        e.target.style.boxShadow = 'none';
                                    }
                                }}
                            >
                                {loading ? (
                                    <span>⏳ Sending Reset Link...</span>
                                ) : (
                                    <span>📧 Send Reset Link</span>
                                )}
                            </button>
                        </form>
                    </>
                ) : (
                    // Success State
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '64px', marginBottom: '15px' }}>✅</div>
                        <h4 style={{ 
                            color: '#4CAF50', 
                            margin: '0 0 15px 0',
                            fontSize: '20px'
                        }}>
                            Check Your Email!
                        </h4>
                        <p style={{ 
                            color: 'rgba(255,255,255,0.9)', 
                            marginBottom: '25px',
                            lineHeight: '1.5'
                        }}>
                            We've sent a password reset link to:<br />
                            <strong style={{ color: '#FFD700' }}>{email}</strong>
                        </p>
                        <p style={{ 
                            color: 'rgba(255,255,255,0.7)', 
                            fontSize: '12px',
                            marginBottom: '20px'
                        }}>
                            📋 <em>Note: In demo mode, this is a simulation. In production, a real email would be sent.</em>
                        </p>
                        
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button 
                                onClick={handleReset}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: 'rgba(255,255,255,0.1)',
                                    border: '1px solid rgba(255,255,255,0.3)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                            >
                                Reset Another Email
                            </button>
                            <button 
                                onClick={onClose}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    color: 'white',
                                    cursor: 'pointer',
                                    fontSize: '14px',
                                    fontWeight: 'bold'
                                }}
                            >
                                Back to Login
                            </button>
                        </div>
                    </div>
                )}

                <div style={{ 
                    textAlign: 'center', 
                    marginTop: '20px',
                    paddingTop: '15px',
                    borderTop: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <p style={{ 
                        color: 'rgba(255,255,255,0.7)', 
                        margin: 0,
                        fontSize: '14px'
                    }}>
                        Remember your password?{' '}
                        <button 
                            onClick={onSwitchToSignIn}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: '#FFD700',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                                fontSize: '14px'
                            }}
                        >
                            Sign In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;