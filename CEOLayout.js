import React, { useState } from 'react';
import CEOSidebar from './CEOSidebar';
import Overview from './Overview';
import Employees from './Employees';
import Customers from './Customers';
import Projects from './Projects';
import companyLogo from '../../assets/logo.png';

const CEOLayout = ({ user, onSignOut, companyData, updateEmployees, updateCustomers, updateProjects }) => {
  const [activeSection, setActiveSection] = useState('overview');

  const renderSection = () => {
    switch(activeSection) {
      case 'overview':
        return (
          <Overview 
            employees={companyData.employees}
            customers={companyData.customers} 
            projects={companyData.projects}
          />
        );
      case 'employees':
        return (
          <Employees 
            employees={companyData.employees}
            updateEmployees={updateEmployees}
          />
        );
      case 'customers':
        return (
          <Customers 
            customers={companyData.customers}
            updateCustomers={updateCustomers}
          />
        );
      case 'projects':
        return (
          <Projects 
            projects={companyData.projects}
            updateProjects={updateProjects}
          />
        );
      default:
        return (
          <Overview 
            employees={companyData.employees}
            customers={companyData.customers}
            projects={companyData.projects}
          />
        );
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
    }}>
      {/* Sidebar */}
      <CEOSidebar 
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
        {/* Top Bar */}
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
        color: '#1B5E20',
        fontSize: '28px',
        fontWeight: 'bold'
      }}>
        Welcome, {user?.role === 'ceo' ? 'CEO' : user?.firstName}!
      </h1>
      <p style={{ 
        margin: '5px 0 0 0', 
        color: '#666',
        fontSize: '16px'
      }}>
        Here's what's happening today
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
      background: '#4CAF50',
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

export default CEOLayout;