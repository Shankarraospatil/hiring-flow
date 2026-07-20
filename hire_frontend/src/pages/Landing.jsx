import React from 'react';
import { 
  Building, 
  GraduationCap, 
  User, 
  ChevronRight 
} from 'lucide-react';

function Landing({ setView, setLoginForm }) {
  return (
    <div className="landing-view fade-in">
      <div className="hero-section">
        <div className="hero-content">
          <span className="promo-badge">Campus-to-Corporate Integration Platform</span>
          <h1>Bridge the Gap to Career Careers</h1>
          <p>
            HiringFlow is a simplified, unified workspace coordinating colleges, companies, and aspiring candidates. Streamline student profile curation, vacancy tracking, and eligibility validation in one premium toolkit.
          </p>
          <div className="hero-actions">
            <button 
              onClick={() => { setLoginForm({ username: '', password: '', role: 'STUDENT' }); setView('login'); }} 
              className="btn btn-primary" 
              style={{ padding: '14px 28px', fontSize: '15px' }}
            >
              Access Portal <ChevronRight size={18} />
            </button>
            <button 
              onClick={() => setView('register-institution')} 
              className="btn btn-secondary" 
              style={{ padding: '14px 28px', fontSize: '15px' }}
            >
              Join as College
            </button>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="glass-card main-graphic-card">
            <div className="card-mock-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <div style={{ padding: '20px' }}>
              <div className="sample-activity">
                <div className="sample-avatar i-bg"><GraduationCap size={16} /></div>
                <div>
                  <h6>Oxford Engineering College</h6>
                  <p style={{ fontSize: '12px' }}>Registered student roster & credentials</p>
                </div>
              </div>
              <div className="sample-activity" style={{ marginLeft: '30px' }}>
                <div className="sample-avatar c-bg"><Building size={16} /></div>
                <div>
                  <h6>Microsoft Placement Drive</h6>
                  <p style={{ fontSize: '12px' }}>Posted SWE Intern (Min CGPA: 8.5)</p>
                </div>
              </div>
              <div className="sample-activity" style={{ marginLeft: '10px' }}>
                <div className="sample-avatar s-bg"><User size={16} /></div>
                <div>
                  <h6>Alice Smith (Student)</h6>
                  <p style={{ fontSize: '12px' }}>Applied for SWE Intern (Status: Shortlisted)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="portal-roles-grid">
        <div className="role-card glass" onClick={() => setView('register-institution')}>
          <div className="role-icon-box institution-box">
            <GraduationCap size={32} />
          </div>
          <h4>Colleges & Institutions</h4>
          <p>Register campus parameters, auto-generate login credentials for batch students, and monitor final placements.</p>
          <span className="role-link">Register Institution <ChevronRight size={16} /></span>
        </div>

        <div className="role-card glass" onClick={() => setView('register-company')}>
          <div className="role-icon-box company-box">
            <Building size={32} />
          </div>
          <h4>Partner Companies</h4>
          <p>Publish job openings with custom filter variables (like Min CGPA) and shortlist incoming applicants.</p>
          <span className="role-link">Register Corporate Space <ChevronRight size={16} /></span>
        </div>

        <div className="role-card glass" onClick={() => { setLoginForm({ username: '', password: '', role: 'STUDENT' }); setView('login'); }}>
          <div className="role-icon-box student-box">
            <User size={32} />
          </div>
          <h4>Students & Candidates</h4>
          <p>Log in with institution-generated credentials, upgrade resume specifics, and apply for eligible vacancies.</p>
          <span className="role-link">Log In to Apply <ChevronRight size={16} /></span>
        </div>
      </div>
    </div>
  );
}

export default Landing;
