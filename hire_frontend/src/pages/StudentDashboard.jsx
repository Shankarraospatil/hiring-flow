import React from 'react';
import { 
  User, 
  Briefcase, 
  FileText, 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  XCircle, 
  ExternalLink 
} from 'lucide-react';

function StudentDashboard({
  activeTab,
  setActiveTab,
  studentProfile,
  setStudentProfile,
  handleUpdateStudentProfile,
  user,
  studentApplications,
  allJobs,
  checkHasApplied,
  handleApplyJob,
  getApplicationStatusBadge
}) {
  return (
    <div className="dashboard-container fade-in">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <Briefcase size={20} color="var(--primary-color)" />
          <h4>Student Dashboard</h4>
        </div>
        <div className="sidebar-menu">
          <button 
            className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            My Profile Setup
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'view-jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('view-jobs')}
          >
            Placement Drives
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Track Applications
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <section className="dashboard-body">
        {activeTab === 'overview' && (
          <div className="manage-grid">
            {/* Left: Modify Profile details */}
            <div className="card glass">
              <div className="profile-top">
                <span className="profile-large-avatar">{studentProfile.name.charAt(0) || 'S'}</span>
                <div>
                  <h4>My Placement Record</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    From: {studentProfile.department || 'Unspecified'} College portal
                  </p>
                </div>
              </div>

              <form onSubmit={handleUpdateStudentProfile} style={{ marginTop: '20px' }}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required
                    value={studentProfile.name}
                    onChange={(e) => setStudentProfile({ ...studentProfile, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Contact Email</label>
                  <input 
                    type="email" 
                    className="form-input" 
                    value={studentProfile.email}
                    onChange={(e) => setStudentProfile({ ...studentProfile, email: e.target.value })}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Department / Branch</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={studentProfile.department}
                      onChange={(e) => setStudentProfile({ ...studentProfile, department: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Current CGPA</label>
                    <input 
                      type="number" 
                      step="0.01" 
                      min="0" 
                      max="10" 
                      className="form-input" 
                      value={studentProfile.cgpa}
                      onChange={(e) => setStudentProfile({ ...studentProfile, cgpa: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Skills (Comma-separated)</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Java, React, SQL, Python"
                    value={studentProfile.skills}
                    onChange={(e) => setStudentProfile({ ...studentProfile, skills: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Resume Link (Google Drive / GitHub / URL)</label>
                  <input 
                    type="url" 
                    className="form-input" 
                    placeholder="e.g. https://github.com/my-resume.pdf"
                    value={studentProfile.resumeUrl}
                    onChange={(e) => setStudentProfile({ ...studentProfile, resumeUrl: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Change Password</label>
                  <input 
                    type="password" 
                    className="form-input" 
                    placeholder="Leave blank to keep current password"
                    value={studentProfile.password}
                    onChange={(e) => setStudentProfile({ ...studentProfile, password: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                  Update Placement Profile
                </button>
              </form>
            </div>

            {/* Right: Quick glance stats */}
            <div>
              <div className="card glass" style={{ marginBottom: '24px' }}>
                <h4>Assigned Institution Parameters</h4>
                <div style={{ marginTop: '12px' }}>
                  <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    Institution registered credentials:
                  </p>
                  <div className="credential-row" style={{ marginTop: '8px' }}>
                    <strong>Login Username:</strong> <span>{user?.username}</span>
                  </div>
                  <div className="credential-row">
                    <strong>Eligible Stream Status:</strong> <span>ACTIVE</span>
                  </div>
                </div>
              </div>

              <div className="card glass">
                <h4>Application Summary</h4>
                <div className="metrics-simple-list" style={{ marginTop: '12px' }}>
                  <div className="metric-simple-row">
                    <span>Total Submissions</span>
                    <strong>{studentApplications.length}</strong>
                  </div>
                  <div className="metric-simple-row">
                    <span>Passed Pre-screen (Shortlisted)</span>
                    <strong style={{ color: 'var(--warning-color)' }}>
                      {studentApplications.filter(a => a.status === 'SHORTLISTED').length}
                    </strong>
                  </div>
                  <div className="metric-simple-row">
                    <span>Final Offers (Placed)</span>
                    <strong style={{ color: 'var(--success-color)' }}>
                      {studentApplications.filter(a => a.status === 'PLACED').length}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'view-jobs' && (
          <div>
            <div className="dashboard-title">
              <h2>Available Collegiate Positions</h2>
              <p>Review jobs published by verified workspace recruiters. Eligibility threshold check applies.</p>
            </div>

            <div className="jobs-cards-grid">
              {allJobs.length === 0 ? (
                <div className="card glass text-center" style={{ gridColumn: '1 / -1', padding: '40px' }}>
                  No active job postings found. Check again later.
                </div>
              ) : (
                allJobs.map(job => {
                  const isEligible = studentProfile.cgpa >= job.minCgpa;
                  const applied = checkHasApplied(job.id);
                  
                  return (
                    <div key={job.id} className="card job-card glass card-hover">
                      <div className="job-card-header">
                        <div>
                          <h5>{job.title}</h5>
                          <p className="company-tag-sub">{job.company.name}</p>
                        </div>
                        <div className="cgpa-badge-right">
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Min CGPA Req</span>
                          <strong>{job.minCgpa}</strong>
                        </div>
                      </div>

                      <div className="job-meta-row">
                        <span className="job-meta-item"><MapPin size={12} /> {job.location || 'Remote'}</span>
                        <span className="job-meta-item"><DollarSign size={12} /> {job.ctc || 'N/A'}</span>
                      </div>

                      <div className="job-card-body">
                        <div className="body-block">
                          <strong>Role description:</strong>
                          <p>{job.description || 'No description provided.'}</p>
                        </div>
                        {job.requirements && (
                          <div className="body-block">
                            <strong>Core requisites:</strong>
                            <p>{job.requirements}</p>
                          </div>
                        )}
                      </div>

                      <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '14px 0' }} />

                      <div className="job-card-footer flex-between">
                        <div>
                          {!isEligible ? (
                            <span className="eligibility-error-inline flex-gap-2">
                              <XCircle size={14} /> Low CGPA (Need {job.minCgpa})
                            </span>
                          ) : (
                            <span className="eligibility-ok-inline flex-gap-2">
                              <CheckCircle size={14} /> Eligible Candidate
                            </span>
                          )}
                        </div>

                        <div>
                          {applied ? (
                            <span className="badge badge-applied font-bold">Applied</span>
                          ) : (
                            <button 
                              onClick={() => handleApplyJob(job.id)} 
                              disabled={!isEligible}
                              className={`btn ${isEligible ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ padding: '6px 16px', fontSize: '13px' }}
                            >
                              Apply Now
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="card glass">
            <h4>My Application Tracker</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Track selection parameters, status changes, and interview outcomes for applied listings.
            </p>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Designation Role</th>
                    <th>Company Recruiter</th>
                    <th>Minimum CGPA Requirement</th>
                    <th>Submission Date</th>
                    <th>Job Status Details</th>
                  </tr>
                </thead>
                <tbody>
                  {studentApplications.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center">You haven't submitted any job applications yet. Go to "Placement Drives" to apply.</td>
                    </tr>
                  ) : (
                    studentApplications.map(app => (
                      <tr key={app.id}>
                        <td>
                          <strong>{app.job.title}</strong>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Location: {app.job.location || 'Remote'}</div>
                        </td>
                        <td>
                          <span>{app.job.company.name}</span>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{app.job.company.industry || 'Tech'}</div>
                        </td>
                        <td>
                          <span>{app.job.minCgpa}</span>
                        </td>
                        <td>
                          <span>{new Date(app.appliedAt).toLocaleDateString()}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                            {getApplicationStatusBadge(app.status)}
                            {app.message && (
                              <div style={{ fontSize: '11px', color: '#1e3a8a', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '4px', padding: '6px 8px', marginTop: '4px', maxWidth: '200px', wordBreak: 'break-word' }}>
                                <strong>Message:</strong> {app.message}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default StudentDashboard;
