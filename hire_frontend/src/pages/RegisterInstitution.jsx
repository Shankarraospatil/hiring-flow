import React from 'react';

function RegisterInstitution({ 
  institutionRegister, 
  setInstitutionRegister, 
  handleRegisterInstitution, 
  setView,
  setLoginForm
}) {
  return (
    <div className="auth-container fade-in">
      <div className="auth-card glass" style={{ maxWidth: '520px' }}>
        <div className="auth-header">
          <h2>Institution Roster Creation</h2>
          <p>Set up college control unit to manage your student cohorts</p>
        </div>

        <form onSubmit={handleRegisterInstitution}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">College Name</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                placeholder="e.g. Oxford Institute of Technology"
                value={institutionRegister.name}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. New York, USA"
                value={institutionRegister.location}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, location: e.target.value })}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Official Email</label>
              <input 
                type="email" 
                className="form-input" 
                required 
                placeholder="e.g. admin@oxfordtech.edu"
                value={institutionRegister.email}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Number</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. +1 555-0199"
                value={institutionRegister.contactNumber}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, contactNumber: e.target.value })}
              />
            </div>
          </div>

          <hr className="form-divider" />

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Account Username</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                placeholder="Choose supervisor username"
                value={institutionRegister.username}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, username: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Master Password</label>
              <input 
                type="password" 
                className="form-input" 
                required 
                placeholder="Create complex password"
                value={institutionRegister.password}
                onChange={(e) => setInstitutionRegister({ ...institutionRegister, password: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
            Register & Open Workspace
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have a college workspace? <a href="#" onClick={(e) => { e.preventDefault(); setLoginForm({ username: '', password: '', role: 'INSTITUTION' }); setView('login'); }}>Log in here</a></p>
        </div>
      </div>
    </div>
  );
}

export default RegisterInstitution;
