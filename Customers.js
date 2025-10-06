import React, { useState } from 'react';

const Customers = ({ customers, updateCustomers }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [newCustomer, setNewCustomer] = useState({
    outletName: '', address1: '', address2: '', address3: '', postCode: '', country: 'India', branch: '', status: 'Running'
  });

  const handleAddCustomer = (e) => {
    e.preventDefault();
    const customer = {
      id: customers.length + 1,
      ...newCustomer,
      address: `${newCustomer.address1} ${newCustomer.address2} ${newCustomer.address3}`.trim()
    };
    const updatedCustomers = [...customers, customer];
    updateCustomers(updatedCustomers); // 🔥 Central state update
    setNewCustomer({ outletName: '', address1: '', address2: '', address3: '', postCode: '', country: 'India', branch: '', status: 'Running' });
    setShowAddForm(false);
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    // Split address back into address lines for editing
    const addressParts = customer.address.split(' ');
    setNewCustomer({
      outletName: customer.outletName,
      address1: addressParts[0] || '',
      address2: addressParts[1] || '',
      address3: addressParts.slice(2).join(' ') || '',
      postCode: customer.postCode,
      country: customer.country,
      branch: customer.branch,
      status: customer.status
    });
    setShowAddForm(true);
  };

  const handleUpdateCustomer = (e) => {
    e.preventDefault();
    const updatedCustomer = {
      ...editingCustomer,
      ...newCustomer,
      address: `${newCustomer.address1} ${newCustomer.address2} ${newCustomer.address3}`.trim()
    };
    const updatedCustomers = customers.map(cust => 
      cust.id === editingCustomer.id ? updatedCustomer : cust
    );
    updateCustomers(updatedCustomers); // 🔥 Central state update
    setEditingCustomer(null);
    setNewCustomer({ outletName: '', address1: '', address2: '', address3: '', postCode: '', country: 'India', branch: '', status: 'Running' });
    setShowAddForm(false);
  };

  const handleDeleteCustomer = (id) => {
    const updatedCustomers = customers.filter(cust => cust.id !== id);
    updateCustomers(updatedCustomers); // 🔥 Central state update
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h2 style={{ color: '#1B5E20', margin: 0 }}>Customers & Outlets</h2>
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
          + Add Outlet
        </button>
      </div>

      {/* Add/Edit Outlet Form */}
      {showAddForm && (
        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '2px solid #1B5E20'
        }}>
          <h3 style={{ color: '#1B5E20', marginBottom: '15px' }}>
            {editingCustomer ? 'Edit Outlet' : 'Register New Outlet'}
          </h3>
          <form onSubmit={editingCustomer ? handleUpdateCustomer : handleAddCustomer} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <input
              type="text"
              placeholder="Outlet Name"
              value={newCustomer.outletName}
              onChange={(e) => setNewCustomer({...newCustomer, outletName: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <input
              type="text"
              placeholder="Address Line 1"
              value={newCustomer.address1}
              onChange={(e) => setNewCustomer({...newCustomer, address1: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <input
              type="text"
              placeholder="Address Line 2"
              value={newCustomer.address2}
              onChange={(e) => setNewCustomer({...newCustomer, address2: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <input
              type="text"
              placeholder="Address Line 3"
              value={newCustomer.address3}
              onChange={(e) => setNewCustomer({...newCustomer, address3: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            />
            <input
              type="text"
              placeholder="Post Code"
              value={newCustomer.postCode}
              onChange={(e) => setNewCustomer({...newCustomer, postCode: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
              required
            />
            <select
              value={newCustomer.country}
              onChange={(e) => setNewCustomer({...newCustomer, country: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            >
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
            <select
              value={newCustomer.branch}
              onChange={(e) => setNewCustomer({...newCustomer, branch: e.target.value})}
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
              value={newCustomer.status}
              onChange={(e) => setNewCustomer({...newCustomer, status: e.target.value})}
              style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
            >
              <option value="Running">Running</option>
              <option value="Closed">Closed</option>
            </select>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '10px' }}>
              <button type="submit" style={{ padding: '10px 20px', background: '#1B5E20', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                {editingCustomer ? 'Update Outlet' : 'Add Outlet'}
              </button>
              <button type="button" onClick={() => {
                setShowAddForm(false);
                setEditingCustomer(null);
                setNewCustomer({ outletName: '', address1: '', address2: '', address3: '', postCode: '', country: 'India', branch: '', status: 'Running' });
              }} style={{ padding: '10px 20px', background: '#666', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Customers Table */}
      <div style={{ background: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#1B5E20', color: 'white' }}>
              <th style={{ padding: '15px', textAlign: 'left' }}>Outlet Name</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Address</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Post Code</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Country</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Branch</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'left' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(customer => (
              <tr key={customer.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '15px', fontWeight: 'bold' }}>{customer.outletName}</td>
                <td style={{ padding: '15px' }}>{customer.address}</td>
                <td style={{ padding: '15px' }}>{customer.postCode}</td>
                <td style={{ padding: '15px' }}>{customer.country}</td>
                <td style={{ padding: '15px' }}>{customer.branch}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    background: customer.status === 'Running' ? '#4CAF50' : '#f44336',
                    color: 'white'
                  }}>
                    {customer.status}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <button 
                    onClick={() => handleEditCustomer(customer)}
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
                    onClick={() => handleDeleteCustomer(customer.id)}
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

export default Customers;