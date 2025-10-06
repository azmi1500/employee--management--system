// components/Employee_Dashboard/TimeTracking.js
import React, { useState, useEffect } from 'react';

const TimeTracking = ({ user, updateEmployees, employees }) => {
  const [isOnline, setIsOnline] = useState(false);
  const [workSessions, setWorkSessions] = useState([]);
  const [currentSessionStart, setCurrentSessionStart] = useState(null);

  const handleToggleStatus = () => {
    const newStatus = !isOnline;
    setIsOnline(newStatus);
    
    if (newStatus) {
      // Going online - start session
      const startTime = new Date();
      setCurrentSessionStart(startTime);
      
      const session = {
        timestamp: startTime.toISOString(),
        action: 'online',
        type: 'session_start'
      };
      setWorkSessions(prev => [session, ...prev.slice(0, 9)]);
    } else {
      // Going offline - end session
      const endTime = new Date();
      const session = {
        timestamp: endTime.toISOString(),
        action: 'offline', 
        type: 'session_end',
        duration: currentSessionStart ? Math.round((endTime - currentSessionStart) / (1000 * 60 * 60)) : 0
      };
      setWorkSessions(prev => [session, ...prev.slice(0, 9)]);
      setCurrentSessionStart(null);
    }

    // Update in CEO Dashboard
    updateEmployees(employees.map(emp => 
      emp.id === user.id 
        ? { ...emp, status: newStatus ? 'online' : 'offline' }
        : emp
    ));
  };

  return (
    <div>
      <h2 style={{ 
        color: '#667eea',
        marginBottom: '30px',
        fontSize: '24px'
      }}>
        Time Tracking
      </h2>

      {/* Current Status Card */}
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '48px',
          marginBottom: '15px'
        }}>
          {isOnline ? '🟢' : '🔴'}
        </div>
        
        <h3 style={{
          color: isOnline ? '#4CAF50' : '#f44336',
          margin: '0 0 10px 0',
          fontSize: '24px'
        }}>
          {isOnline ? 'Currently Online - Working' : 'Currently Offline'}
        </h3>
        
        <p style={{ color: '#666', marginBottom: '25px' }}>
          {isOnline ? 'You are actively working. Time is being tracked.' : 'Click the button below to start working.'}
        </p>

        <button 
          onClick={handleToggleStatus}
          style={{
            padding: '15px 40px',
            background: isOnline 
              ? 'linear-gradient(135deg, #f44336, #d32f2f)' 
              : 'linear-gradient(135deg, #4CAF50, #45a049)',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}
        >
          {isOnline ? '⏹️ Clock Out' : '▶️ Clock In'}
        </button>

        {currentSessionStart && (
          <div style={{
            marginTop: '15px',
            padding: '10px',
            background: '#e8f5e8',
            borderRadius: '8px',
            color: '#2e7d32',
            fontSize: '14px'
          }}>
            Session started: {currentSessionStart.toLocaleTimeString()}
          </div>
        )}
      </div>

      {/* Recent Activities */}
      <div style={{
        background: 'white',
        borderRadius: '15px',
        padding: '25px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ 
          margin: '0 0 20px 0',
          color: '#667eea',
          fontSize: '20px'
        }}>
          Recent Activities
        </h3>
        
        {workSessions.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {workSessions.map((session, index) => (
              <div key={index} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                padding: '12px',
                background: '#f8f9fa',
                borderRadius: '8px'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: session.action === 'online' ? '#4CAF50' : '#f44336'
                }}></div>
                
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 'bold', color: '#333' }}>
                    {session.action === 'online' ? '🟢 Clocked In' : '🔴 Clocked Out'}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {new Date(session.timestamp).toLocaleString()}
                    {session.duration && ` • ${session.duration} hours worked`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            No recent activities. Start tracking your time!
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeTracking;