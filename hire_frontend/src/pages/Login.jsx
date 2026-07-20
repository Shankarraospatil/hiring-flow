import React from 'react';
import { 
  Building, 
  GraduationCap, 
  User 
} from 'lucide-react';
import { API_BASE } from '../config';

function Login({ 
  loginForm, 
  setLoginForm, 
  handleLogin, 
  setView 
}) {
  return (
    <div className="auth-container fade-in">
      <div className="auth-card glass">
        <div className="auth-header">
          <h2>Access Portal</h2>
          <p>Choose workspace credentials parameter below to log in</p>
        </div>

        <div className="role-selectors">
          <button 
            type="button"
            className={`role-select-tab ${loginForm.role === 'STUDENT' ? 'active' : ''}`}
            onClick={() => setLoginForm({ ...loginForm, role: 'STUDENT' })}
          >
            <User size={16} /> Student
          </button>
          <button 
            type="button"
            className={`role-select-tab ${loginForm.role === 'INSTITUTION' ? 'active' : ''}`}
            onClick={() => setLoginForm({ ...loginForm, role: 'INSTITUTION' })}
          >
            <GraduationCap size={16} /> College
          </button>
          <button 
            type="button"
            className={`role-select-tab ${loginForm.role === 'COMPANY' ? 'active' : ''}`}
            onClick={() => setLoginForm({ ...loginForm, role: 'COMPANY' })}
          >
            <Building size={16} /> Company
          </button>
        </div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input 
              type="text" 
              className="form-input" 
              required 
              placeholder="Enter your system username"
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input 
              type="password" 
              className="form-input" 
              required 
              placeholder="Enter password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
            Launch Dashboard
          </button>
        </form>

        <div className="auth-footer">
          <p>College space not set up? <a href="#" onClick={(e) => { e.preventDefault(); setView('register-institution'); }}>Register Institution</a></p>
          <p style={{ marginTop: '8px' }}>Company looking to hire? <a href="#" onClick={(e) => { e.preventDefault(); setView('register-company'); }}>Create corporate profile</a></p>
        </div>
      </div>
    </div>
  );
}

export default Login;
