// components/Employee_Dashboard/EmployeeSidebar.js
import React from 'react';

const EmployeeSidebar = ({ activeSection, setActiveSection, onSignOut, user }) => {
  const sidebarStyle = {
    width: '250px',
    background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    position: 'fixed',
    height: '100vh',
    left: 0,
    top: 0,
    padding: '20px 0',
    boxShadow: '4px 0 15px rgba(0,0,0,0.1)'
  };

  const menuItemStyle = (isActive) => ({
    padding: '15px 25px',
    cursor: 'pointer',
    borderLeft: isActive ? '4px solid #FFD700' : '4px solid transparent',
    background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    transition: 'all 0.3s ease',
    fontSize: '16px',
    fontWeight: isActive ? '600' : '400'
  });

  const menuItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'projects', label: 'My Projects', icon: '🚀' },
    { id: 'time', label: 'Time Tracking', icon: '⏱️' },
    { id: 'profile', label: 'My Profile', icon: '👤' }
  ];

  return (
    <div style={sidebarStyle}>
      {/* Company Logo & Name */}
      <div style={{
        padding: '0 25px 30px 25px',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '10px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            background: '#FFD700',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#667eea'
          }}>
            E
          </div>
          <div>
            <h2 style={{ 
              margin: 0, 
              fontSize: '20px',
              fontWeight: 'bold'
            }}>
              EmployeePro
            </h2>
            <p style={{ 
              margin: 0, 
              fontSize: '12px',
              opacity: 0.8
            }}>
              Employee Portal
            </p>
          </div>
        </div>
        
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '12px',
          marginTop: '10px'
        }}>
          <div style={{ fontWeight: 'bold' }}>{user?.role} Dashboard</div>
          <div>{user?.email}</div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav>
        {menuItems.map(item => (
          <div
            key={item.id}
            style={menuItemStyle(activeSection === item.id)}
            onClick={() => setActiveSection(item.id)}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255,255,255,0.15)';
            }}
            onMouseLeave={(e) => {
              if (activeSection !== item.id) {
                e.target.style.background = 'transparent';
              }
            }}
          >
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            {item.label}
          </div>
        ))}
      </nav>

      {/* Sign Out Button */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '25px',
        right: '25px'
      }}>
        <button
          onClick={onSignOut}
          style={{
            width: '100%',
            padding: '12px',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '8px',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255,255,255,0.1)';
          }}
        >
          <span>🚪</span>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default EmployeeSidebar;