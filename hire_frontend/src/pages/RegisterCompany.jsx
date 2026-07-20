import React from 'react';

function RegisterCompany({
  companyRegister,
  setCompanyRegister,
  handleRegisterCompany,
  setView,
  setLoginForm
}) {
  return (
    <div className="auth-container fade-in">
      <div className="auth-card glass" style={{ maxWidth: '520px' }}>
        <div className="auth-header">
          <h2>Corporate Hub Registry</h2>
          <p>Create your vacancy board space to filter student candidates</p>
        </div>

        <form onSubmit={handleRegisterCompany}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Company Name</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                placeholder="e.g. Innovate Corp"
                value={companyRegister.name}
                onChange={(e) => setCompanyRegister({ ...companyRegister, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Industry Sector</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Software, Finance"
                value={companyRegister.industry}
                onChange={(e) => setCompanyRegister({ ...companyRegister, industry: e.target.value })}
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Corporate Email</label>
              <input 
                type="email" 
                className="form-input" 
                required 
                placeholder="e.g. recruit@innovate.com"
                value={companyRegister.email}
                onChange={(e) => setCompanyRegister({ ...companyRegister, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Official Website</label>
              <input 
                type="url" 
                className="form-input" 
                placeholder="e.g. https://innovate.com"
                value={companyRegister.website}
                onChange={(e) => setCompanyRegister({ ...companyRegister, website: e.target.value })}
              />
            </div>
          </div>

          <hr className="form-divider" />

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Recruiter Username</label>
              <input 
                type="text" 
                className="form-input" 
                required 
                placeholder="Choose corporate administrator"
                value={companyRegister.username}
                onChange={(e) => setCompanyRegister({ ...companyRegister, username: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Registry Password</label>
              <input 
                type="password" 
                className="form-input" 
                required 
                placeholder="Create security password"
                value={companyRegister.password}
                onChange={(e) => setCompanyRegister({ ...companyRegister, password: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px', marginTop: '10px' }}>
            Build Corporate Space
          </button>
        </form>

        <div className="auth-footer">
          <p>Already registered your company? <a href="#" onClick={(e) => { e.preventDefault(); setLoginForm({ username: '', password: '', role: 'COMPANY' }); setView('login'); }}>Recruiter Login</a></p>
        </div>
      </div>
    </div>
  );
}

export default RegisterCompany;
