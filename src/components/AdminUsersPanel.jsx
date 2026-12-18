import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminService } from '../services/mockBackend';

const AdminUsersPanel = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const data = await adminService.getAllUsers();
      setUsers(data);
    } catch (e) {
      toast.error('Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async (userId, currentStatus, role) => {
    if (role === 'admin') {
      toast.error('Cannot deactivate an administrator.');
      return;
    }
    
    const action = currentStatus ? 'Deactivate' : 'Activate';
    
    toast((t) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '5px' }}>
        <strong style={{ color: '#fff', fontSize: '1.05rem' }}>Confirm Action</strong>
        <span style={{ color: '#ccc' }}>Are you sure you want to {action.toLowerCase()} this user?</span>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '5px' }}>
          <button 
            onClick={() => toast.dismiss(t.id)}
            style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Cancel
          </button>
          <button 
            onClick={async () => { 
              toast.dismiss(t.id);
              try {
                await adminService.toggleUserStatus(userId);
                toast.success(`User ${action.toLowerCase()}d successfully`);
                loadUsers();
              } catch (e) {
                toast.error(e.message);
              }
            }}
            style={{ background: 'var(--accent-blue)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            OK
          </button>
        </div>
      </div>
    ), { duration: Infinity, style: { background: '#111', border: '1px solid #333' } });
  };

  const handleDeleteUser = async (userId) => {
    toast((t) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '5px' }}>
        <strong style={{ color: '#ff4757', fontSize: '1.05rem' }}>Warning: Permanent Action</strong>
        <span style={{ color: '#ccc' }}>Are you sure you want to completely remove this account? This cannot be undone.</span>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '5px' }}>
          <button 
            onClick={() => toast.dismiss(t.id)}
            style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Cancel
          </button>
          <button 
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                await adminService.deleteUser(userId);
                toast.success("User removed successfully.");
                loadUsers();
              } catch (e) {
                toast.error(e.message);
              }
            }}
            style={{ background: '#ff4757', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}
          >
            Delete
          </button>
        </div>
      </div>
    ), { duration: Infinity, style: { background: '#111', border: '1px solid #ff4757' } });
  };

  if (isLoading) return <div style={{ color: '#fff', padding: '20px' }}>Loading users database...</div>;

  return (
    <div style={{ marginTop: '40px' }}>
      <h3 style={{ marginBottom: '20px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
        <i className="fa-solid fa-users" style={{ marginRight: '10px', color: 'var(--accent-blue)' }}></i>
        Manage Users & Analytics
      </h3>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px' }}>
          <div className="stat-value">{users.length}</div>
          <div className="stat-label">Total Registered Users</div>
        </div>
        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px' }}>
          <div className="stat-value">{users.filter(u => u.isActive).length}</div>
          <div className="stat-label">Active Accounts</div>
        </div>
        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px' }}>
          <div className="stat-value">{users.filter(u => u.role === 'admin').length}</div>
          <div className="stat-label">Admin Roles</div>
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', color: '#eee', textAlign: 'left' }}>
          <thead style={{ background: 'rgba(0,0,0,0.5)' }}>
            <tr>
              <th style={{ padding: '15px' }}>Name</th>
              <th style={{ padding: '15px' }}>Email</th>
              <th style={{ padding: '15px' }}>Role</th>
              <th style={{ padding: '15px' }}>Status</th>
              <th style={{ padding: '15px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '15px' }}>{u.name}</td>
                <td style={{ padding: '15px' }}>{u.email}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', background: u.role === 'admin' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255,255,255,0.1)', color: u.role === 'admin' ? '#38bdf8' : '#ccc' }}>
                    {u.role.toUpperCase()}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <span style={{ color: u.isActive ? '#2ed573' : '#ff4757', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: u.isActive ? '#2ed573' : '#ff4757' }}></span>
                    {u.isActive ? 'Active' : 'Deactivated'}
                  </span>
                </td>
                <td style={{ padding: '15px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button 
                      onClick={() => handleToggleStatus(u.id, u.isActive, u.role)}
                      disabled={u.role === 'admin'}
                      style={{
                        background: u.isActive ? 'rgba(255,71,87,0.1)' : 'rgba(46,213,115,0.1)',
                        color: u.isActive ? '#ff4757' : '#2ed573',
                        border: '1px solid currentColor',
                        padding: '6px 12px',
                        borderRadius: '6px',
                        cursor: u.role === 'admin' ? 'not-allowed' : 'pointer',
                        opacity: u.role === 'admin' ? 0.3 : 1
                      }}
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                    
                    {!u.isActive && u.role !== 'admin' && (
                      <button
                        onClick={() => handleDeleteUser(u.id)}
                        style={{
                          background: 'rgba(255,0,0,0.2)',
                          color: '#ff4d4d',
                          border: '1px solid currentColor',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          cursor: 'pointer'
                        }}
                        title="Permanently remove user"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPanel;
