import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminInfo, setAdminInfo] = useState(null);
  const [loginForm, setLoginForm] = useState({
    adminId: '',
    password: ''
  });
  const [statusForm, setStatusForm] = useState({
    applicationId: '',
    status: 'Pending',
    type: 'gazetted'
  });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  // Check if admin is already logged in
  useEffect(() => {
    const savedAdmin = localStorage.getItem('adminInfo');
    if (savedAdmin) {
      setAdminInfo(JSON.parse(savedAdmin));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', loginForm);
      
      if (response.data.message === 'Admin login successful') {
        setAdminInfo(response.data.admin);
        setIsLoggedIn(true);
        localStorage.setItem('adminInfo', JSON.stringify(response.data.admin));
        setMessage('Login successful!');
        setLoginForm({ adminId: '', password: '' });
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAdminInfo(null);
    localStorage.removeItem('adminInfo');
    setMessage('Logged out successfully');
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const endpoint = statusForm.type === 'gazetted' 
        ? '/api/status/admin/gazetted' 
        : '/api/status/admin/nongazetted';

      const response = await axios.put(`http://localhost:5000${endpoint}`, {
        applicationId: statusForm.applicationId,
        status: statusForm.status,
        adminId: adminInfo.adminId,
        password: loginForm.password // You might want to store this securely
      });

      setMessage(response.data.message);
      setStatusForm({
        applicationId: '',
        status: 'Pending',
        type: 'gazetted'
      });
    } catch (error) {
      setMessage(error.response?.data?.message || 'Status update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="admin-container">
        <div className="admin-login-card">
          <h2>🔐 Admin Login</h2>
          <p className="admin-info">
            Only authorized admin users can access this panel.
          </p>
          
          <form onSubmit={handleLogin} className="admin-form">
            <div className="form-group">
              <label>Admin ID:</label>
              <input
                type="text"
                value={loginForm.adminId}
                onChange={(e) => setLoginForm({...loginForm, adminId: e.target.value})}
                placeholder="ADMIN001, ADMIN002, or ADMIN003"
                required
              />
            </div>
            
            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                placeholder="Enter admin password"
                required
              />
            </div>
            
            <button type="submit" disabled={loading} className="login-btn">
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          {message && (
            <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

                     <div className="admin-credentials">
             <h4>📋 Admin Credentials:</h4>
             <div className="credential-item">
               <strong>ADMIN001:</strong> Laxmi@123
             </div>
             <div className="credential-item">
               <strong>ADMIN002:</strong> Laxmi@123
             </div>
             <div className="credential-item">
               <strong>ADMIN003:</strong> Laxmi@123
             </div>
             <div className="credential-note">
               <em>All 3 admin accounts use the same password</em>
             </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h2>🚂 Railway I-Card Admin Dashboard</h2>
        <div className="admin-info">
          <span>Welcome, {adminInfo?.name} ({adminInfo?.adminId})</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="admin-content">
        <div className="status-update-section">
          <h3>📝 Update Application Status</h3>
          
          <form onSubmit={handleStatusUpdate} className="status-form">
            <div className="form-row">
              <div className="form-group">
                <label>Application Type:</label>
                <select
                  value={statusForm.type}
                  onChange={(e) => setStatusForm({...statusForm, type: e.target.value})}
                >
                  <option value="gazetted">Gazetted</option>
                  <option value="nongazetted">Non-Gazetted</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Application ID:</label>
                <input
                  type="text"
                  value={statusForm.applicationId}
                  onChange={(e) => setStatusForm({...statusForm, applicationId: e.target.value})}
                  placeholder="Enter Application ID"
                  required
                />
              </div>
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>New Status:</label>
                <select
                  value={statusForm.status}
                  onChange={(e) => setStatusForm({...statusForm, status: e.target.value})}
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Documents Required">Documents Required</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Admin Password:</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                  placeholder="Enter password to confirm"
                  required
                />
              </div>
            </div>
            
            <button type="submit" disabled={loading} className="update-btn">
              {loading ? 'Updating...' : 'Update Status'}
            </button>
          </form>

          {message && (
            <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}
        </div>

        <div className="admin-stats">
          <h3>📊 Admin Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <h4>Logged in as</h4>
              <p>{adminInfo?.adminId}</p>
            </div>
            <div className="stat-card">
              <h4>Admin Name</h4>
              <p>{adminInfo?.name}</p>
            </div>
            <div className="stat-card">
              <h4>Email</h4>
              <p>{adminInfo?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 