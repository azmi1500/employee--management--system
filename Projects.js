import React, { useState } from 'react';

const Projects = ({ projects, updateProjects }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [newProject, setNewProject] = useState({
    title: '', startDate: '', endDate: '', branch: '', status: 'In Progress', assignedTo: ''
  });

  const handleAddProject = (e) => {
    e.preventDefault();
    const project = {
      id: projects.length + 1,
      ...newProject
    };
    const updatedProjects = [...projects, project];
    updateProjects(updatedProjects); // 🔥 Central state update
    setNewProject({ title: '', startDate: '', endDate: '', branch: '', status: 'In Progress', assignedTo: '' });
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
    updateProjects(updatedProjects); // 🔥 Central state update
    setEditingProject(null);
    setNewProject({ title: '', startDate: '', endDate: '', branch: '', status: 'In Progress', assignedTo: '' });
    setShowAddForm(false);
  };

  const handleDeleteProject = (id) => {
    const updatedProjects = projects.filter(proj => proj.id !== id);
    updateProjects(updatedProjects); // 🔥 Central state update
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#1B5E20', margin: 0 }}>Projects Management</h2>
        <button 
          onClick={() => setShowAddForm(true)}
          style={{
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #1B5E20, #2E7D32)',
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
          border: '2px solid #1B5E20'
        }}>
          <h3 style={{ color: '#1B5E20', marginBottom: '15px' }}>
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
              <option value="">Select Branch</option>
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
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="On Hold">On Hold</option>
            </select>
            <input
              type="text"
              placeholder="Assigned To"
              value={newProject.assignedTo}
              onChange={(e) => setNewProject({...newProject, assignedTo: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ padding: '10px 20px', background: '#1B5E20', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                {editingProject ? 'Update Project' : 'Add Project'}
              </button>
              <button type="button" onClick={() => {
                setShowAddForm(false);
                setEditingProject(null);
                setNewProject({ title: '', startDate: '', endDate: '', branch: '', status: 'In Progress', assignedTo: '' });
              }} style={{ padding: '10px 20px', background: '#666', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects Table */}
      <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#1B5E20', color: 'white' }}>
              <th style={{ padding: '15px', textAlign: 'left' }}>Project Title</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Start Date</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>End Date</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Branch</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Assigned To</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{project.title}</td>
                <td style={{ padding: '15px' }}>{project.startDate}</td>
                <td style={{ padding: '15px' }}>{project.endDate}</td>
                <td style={{ padding: '15px' }}>{project.branch}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: project.status === 'Completed' ? '#4CAF50' : 
                               project.status === 'In Progress' ? '#FFD700' : '#f44336',
                    color: project.status === 'In Progress' ? '#333' : 'white'
                  }}>
                    {project.status}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>{project.assignedTo}</td>
                <td style={{ padding: '15px' }}>
                  <button 
                    onClick={() => handleEditProject(project)}
                    style={{ 
                      marginRight: '8px', 
                      padding: '6px 12px', 
                      background: '#FFD700', 
                      color: '#333', 
                      border: 'none', 
                      borderRadius: '4px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteProject(project.id)}
                    style={{ 
                      padding: '6px 12px', 
                      background: '#f44336', 
                      color: 'white', 
                      border: 'none', 
                      borderRadius: '4px', 
                      cursor: 'pointer',
                      fontSize: '12px'
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Projects;  