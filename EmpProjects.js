// components/Employee_Dashboard/EmpProjects.js
import React, { useState } from 'react';

const EmpProjects = ({ user, projects, updateProjects }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '', startDate: '', endDate: '', branch: user.branch, status: 'In Progress', assignedTo: user.firstName
  });

  // 🔥 UPDATED FILTER - Multiple matching methods
  const myProjects = projects.filter(project => {
    const assignedTo = project.assignedTo?.toLowerCase();
    const userName = user.firstName?.toLowerCase();
    const userEmail = user.email?.toLowerCase();
    const userUsername = user.username?.toLowerCase();
    const userFullName = user.name?.toLowerCase();
    
    return (
      assignedTo === userName ||
      assignedTo === userUsername || 
      assignedTo === userFullName ||
      assignedTo?.includes(userName) ||
      assignedTo?.includes(userUsername) ||
      project.assignedTo === user.name // Fallback to full name
    );
  });

  // Debug console.log
  console.log('🔍 DEBUG - EmpProjects:');
  console.log('User:', user);
  console.log('All Projects:', projects);
  console.log('My Filtered Projects:', myProjects);

  // ... rest of your existing code (handleAddProject, handleEditProject, etc.)
  const handleAddProject = (e) => {
    e.preventDefault();
    const project = {
      id: Date.now(),
      ...newProject,
      assignedTo: user.firstName
    };
    const updatedProjects = [...projects, project];
    updateProjects(updatedProjects);
    setNewProject({ title: '', startDate: '', endDate: '', branch: user.branch, status: 'In Progress', assignedTo: user.firstName });
    setShowAddForm(false);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setNewProject({
      title: project.title,
      startDate: project.startDate,
      endDate: project.endDate,
      branch: project.branch,
      status: project.status,
      assignedTo: project.assignedTo
    });
    setShowAddForm(true);
  };

  const handleUpdateProject = (e) => {
    e.preventDefault();
    const updatedProject = {
      ...editingProject,
      ...newProject
    };
    const updatedProjects = projects.map(proj => 
      proj.id === editingProject.id ? updatedProject : proj
    );
    updateProjects(updatedProjects);
    setEditingProject(null);
    setNewProject({ title: '', startDate: '', endDate: '', branch: user.branch, status: 'In Progress', assignedTo: user.firstName });
    setShowAddForm(false);
  };

  const handleDeleteProject = (id) => {
    const updatedProjects = projects.filter(proj => proj.id !== id);
    updateProjects(updatedProjects);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return '#4CAF50';
      case 'In Progress': return '#FFD700';
      case 'Not Started': return '#f44336';
      default: return '#666';
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#667eea', margin: 0 }}>My Projects</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          + Add Project
        </button>
      </div>

      {/* Add/Edit Project Form */}
      {showAddForm && (
        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '2px solid #667eea'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '15px' }}>
            {editingProject ? 'Edit Project' : 'Add New Project'}
          </h3>
          <form onSubmit={editingProject ? handleUpdateProject : handleAddProject} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input
              type="text"
              placeholder="Project Title"
              value={newProject.title}
              onChange={(e) => setNewProject({...newProject, title: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <input
              type="date"
              placeholder="Start Date"
              value={newProject.startDate}
              onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <input
              type="date"
              placeholder="End Date"
              value={newProject.endDate}
              onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <select
              value={newProject.branch}
              onChange={(e) => setNewProject({...newProject, branch: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            >
              <option value="Chennai">Chennai</option>
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi">Delhi</option>
            </select>
            <select
              value={newProject.status}
              onChange={(e) => setNewProject({...newProject, status: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            >
              <option value="Not Started">Not Started</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
            </select>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ padding: '10px 20px', background: '#667eea', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                {editingProject ? 'Update Project' : 'Add Project'}
              </button>
              <button type="button" onClick={() => {
                setShowAddForm(false);
                setEditingProject(null);
                setNewProject({ title: '', startDate: '', endDate: '', branch: user.branch, status: 'In Progress', assignedTo: user.firstName });
              }} style={{ padding: '10px 20px', background: '#666', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects Display */}
      {myProjects.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '20px'
        }}>
          {myProjects.map(project => (
            <div key={project.id} style={{
              background: 'white',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              border: `2px solid ${getStatusColor(project.status)}20`
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                <h3 style={{ margin: 0, color: '#333', fontSize: '18px' }}>{project.title}</h3>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '15px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  background: getStatusColor(project.status),
                  color: project.status === 'In Progress' ? '#333' : 'white'
                }}>
                  {project.status}
                </span>
              </div>
              
              <div style={{ marginBottom: '15px' }}>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                  <strong>Duration:</strong> {project.startDate} to {project.endDate}
                </div>
                <div style={{ fontSize: '14px', color: '#666', marginBottom: '5px' }}>
                  <strong>Branch:</strong> {project.branch}
                </div>
                <div style={{ fontSize: '14px', color: '#666' }}>
                  <strong>Assigned To:</strong> {project.assignedTo}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handleEditProject(project)}
                  style={{ 
                    padding: '8px 16px', 
                    background: '#FFD700', 
                    color: '#333', 
                    border: 'none', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '14px',
                    flex: 1
                  }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDeleteProject(project.id)}
                  style={{ 
                    padding: '8px 16px', 
                    background: '#f44336', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontSize: '14px',
                    flex: 1
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>No Projects Assigned</h3>
          <p style={{ color: '#999', margin: 0 }}>You don't have any projects assigned yet.</p>
        </div>
      )}
    </div>
  );
};

export default EmpProjects;