// components/Employee_Dashboard/EmpHome.js
import React, { useState, useEffect } from 'react';
import StatsCard from '../Common/StatsCard';

const EmpHome = ({ user, companyData }) => {
  const [workHours, setWorkHours] = useState({
    currentWeek: 0,
    currentMonth: 0,
    last6Months: [0, 0, 0, 0, 0, 0]
  });

  // Mock data - later replace with actual time tracking
  useEffect(() => {
    setWorkHours({
      currentWeek: 32,
      currentMonth: 120,
      last6Months: [140, 135, 128, 145, 132, 120]
    });
  }, []);

  return (
    <div>
      <h2 style={{ 
        color: '#667eea',
        marginBottom: '30px',
        fontSize: '24px'
      }}>
        Employee Dashboard
      </h2>

      {/* Stats Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <StatsCard 
          title="Current Status"
          value={user.status === 'online' ? '🟢 Online' : '🔴 Offline'}
          color={user.status === 'online' ? '#4CAF50' : '#f44336'}
          icon={user.status === 'online' ? '🟢' : '🔴'}
          subtitle="Time Tracking"
        />
        
        <StatsCard 
          title="This Week"
          value={`${workHours.currentWeek} hrs`}
          color="#FFD700"
          icon="📅"
          subtitle="Working Hours"
        />
        
        <StatsCard 
          title="This Month"
          value={`${workHours.currentMonth} hrs`}
          color="#667eea"
          icon="📊"
          subtitle="Total Hours"
        />
        
        <StatsCard 
          title="My Projects"
          value={companyData.projects.filter(p => p.assignedTo === user.firstName).length}
          color="#764ba2"
          icon="🚀"
          subtitle="Active Projects"
        />
      </div>

      {/* Work Hours Chart */}
      <div style={{
        background: '#f8f9fa',
        borderRadius: '12px',
        padding: '25px',
        border: '1px solid #e9ecef',
        marginBottom: '30px'
      }}>
        <h3 style={{ 
          margin: '0 0 20px 0',
          color: '#667eea',
          fontSize: '20px'
        }}>
          Last 6 Months Work Hours
        </h3>
        
        <div style={{
          display: 'flex',
          alignItems: 'end',
          gap: '15px',
          height: '150px',
          padding: '20px 0'
        }}>
          {workHours.last6Months.map((hours, index) => {
            const months = ['6M', '5M', '4M', '3M', '2M', '1M'];
            const height = Math.max((hours / 160) * 100, 10);
            
            return (
              <div key={index} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{
                  height: `${height}px`,
                  background: 'linear-gradient(to top, #667eea, #764ba2)',
                  borderRadius: '5px 5px 0 0',
                  marginBottom: '8px',
                  position: 'relative'
                }}>
                  <span style={{
                    position: 'absolute',
                    top: '-25px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: '#333'
                  }}>
                    {hours}h
                  </span>
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 'bold',
                  color: '#666'
                }}>
                  {months[index]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '25px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ 
          margin: '0 0 20px 0',
          color: '#667eea',
          fontSize: '20px'
        }}>
          Quick Actions
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '15px'
        }}>
          <button style={{
            padding: '15px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}>
            ⏱️ Time Tracking
          </button>
          
          <button style={{
            padding: '15px',
            background: 'linear-gradient(135deg, #4CAF50, #45a049)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}>
            🚀 My Projects
          </button>
          
          <button style={{
            padding: '15px',
            background: 'linear-gradient(135deg, #FFD700, #ffcc00)',
            color: '#333',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}>
            👤 My Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmpHome;