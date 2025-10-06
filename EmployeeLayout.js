// components/Employee_Dashboard/EmployeeLayout.js
import React, { useState } from 'react';
import EmployeeSidebar from './EmployeeSidebar';
import EmpHome from './EmpHome';
import EmpProjects from './EmpProjects';
import TimeTracking from './TimeTracking';
import EmpProfile from './EmpProfile';
import companyLogo from '../../assets/logo.png';

const EmployeeLayout = ({ user, onSignOut, companyData, updateEmployees, updateProjects }) => {
  const [activeSection, setActiveSection] = useState('home');

  const renderSection = () => {
    switch(activeSection) {
      case 'home':
        return <EmpHome user={user} companyData={companyData} />;
      case 'projects':
        return <EmpProjects user={user} projects={companyData.projects} updateProjects={updateProjects} />;
      case 'time':
        return <TimeTracking user={user} updateEmployees={updateEmployees} employees={companyData.employees} />;
      case 'profile':
        return <EmpProfile user={user} updateEmployees={updateEmployees} employees={companyData.employees} />;
      default:
        return <EmpHome user={user} companyData={companyData} />;
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <EmployeeSidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onSignOut={onSignOut}
        user={user}
      />
      
      {/* Main Content */}
      <div style={{ 
        flex: 1, 
        padding: '20px',
        marginLeft: '250px' // Sidebar width
      }}>
      {/* Top Bar with Logo */}
<div style={{
  background: 'white',
  borderRadius: '15px',
  padding: '20px 30px',
  marginBottom: '20px',
  boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center'
}}>
  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
    {/* ✅ ADDED LOGO */}
    <img 
      src={companyLogo} 
      alt="Company Logo" 
      style={{ 
        width: '50px', 
        height: '50px',
        borderRadius: '8px',
        objectFit: 'cover'
      }}
    />
    <div>
      <h1 style={{ 
        margin: 0, 
        color: '#667eea',
        fontSize: '28px',
        fontWeight: 'bold'
      }}>
        Welcome, {user?.firstName}!
      </h1>
      <p style={{ 
        margin: '5px 0 0 0', 
        color: '#666',
        fontSize: '16px'
      }}>
        Employee Dashboard
      </p>
    </div>
  </div>
  
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  }}>
    <div style={{
      padding: '8px 16px',
      background: '#667eea',
      color: 'white',
      borderRadius: '20px',
      fontSize: '14px',
      fontWeight: 'bold'
    }}>
      {new Date().toLocaleDateString('en-IN', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}
    </div>
  </div>
</div>
        {/* Section Content */}
        <div style={{
          background: 'white',
          borderRadius: '15px',
          padding: '30px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          minHeight: 'calc(100vh - 200px)'
        }}>
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default EmployeeLayout;