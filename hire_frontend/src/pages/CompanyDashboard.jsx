import React from 'react';
import { 
  Briefcase, 
  Users, 
  Award, 
  CheckCircle, 
  Plus, 
  FileText,
  ExternalLink 
} from 'lucide-react';

function CompanyDashboard({
  activeTab,
  setActiveTab,
  stats,
  companyJobs,
  newJob,
  setNewJob,
  handlePostJob,
  companyApplications,
  handleUpdateApplicationStatus,
  getApplicationStatusBadge,
  actionNotes,
  setActionNotes
}) {
  return (
    <div className="dashboard-container fade-in">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <Briefcase size={20} color="var(--primary-color)" />
          <h4>Corporate Hub</h4>
        </div>
        <div className="sidebar-menu">
          <button 
            className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Recruit Data
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'post-job' ? 'active' : ''}`}
            onClick={() => setActiveTab('post-job')}
          >
            Post Placement Job
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Manage Applicants
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <section className="dashboard-body">
        {activeTab === 'overview' && (
          <div>
            <div className="dashboard-title">
              <h2>Corporate Executive Dashboard</h2>
              <p>Manage job descriptions, check current candidate volumes, and evaluate status parameters</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card card glass">
                <div style={{ color: 'var(--primary-color)' }}><Briefcase size={28} /></div>
                <div>
                  <h3>{stats.totalJobs}</h3>
                  <p>Active Job Posts</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--secondary-color)' }}><Users size={28} /></div>
                <div>
                  <h3>{stats.totalApplicants}</h3>
                  <p>Incoming Applications</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--warning-color)' }}><Award size={28} /></div>
                <div>
                  <h3>{stats.shortlisted}</h3>
                  <p>Shortlisted Profiles</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--success-color)' }}><CheckCircle size={28} /></div>
                <div>
                  <h3>{stats.placed}</h3>
                  <p>Candidates Placed / Hired</p>
                </div>
              </div>
            </div>

            <div className="card glass" style={{ marginTop: '24px' }}>
              <h4>Active Listings & Vacancies</h4>
              <div className="table-container" style={{ marginTop: '12px' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Role Title</th>
                      <th>Location / CTC</th>
                      <th>Criteria CGPA</th>
                      <th>Listing Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companyJobs.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center">No jobs posted. Use the "Post Placement Job" sidebar tab to publish.</td>
                      </tr>
                    ) : (
                      companyJobs.map(job => (
                        <tr key={job.id}>
                          <td>
                            <strong>{job.title}</strong>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{job.role}</div>
                          </td>
                          <td>
                            <span>{job.location || 'Remote'}</span>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>CTC: {job.ctc || 'N/A'}</div>
                          </td>
                          <td>
                            <div className="cgpa-eligibility-badge">Min CGPA: {job.minCgpa || '0.0'}</div>
                          </td>
                          <td>
                            <span>{new Date(job.createdAt).toLocaleDateString()}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'post-job' && (
          <div className="card glass" style={{ maxWidth: '640px', margin: '0 auto' }}>
            <div className="auth-header" style={{ marginBottom: '24px' }}>
              <h2>Create Placement Drive Listing</h2>
              <p>Fill out criteria constraints and candidate requisites below</p>
            </div>

            <form onSubmit={handlePostJob}>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Job Title</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    required 
                    placeholder="e.g. Associate Software Engineer"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Department Role Group</label>
                  <input 
                    type="text" 
                    className="form-input" 
                    placeholder="e.g. Full Stack Developer, QA Tester"
                    value={newJob.role}
                    onChange={(e) => setNewJob({ ...newJob, role: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Eligibility Threshold (Min CGPA)</label>
                  <input 
                    type="number" 
                    step="0.01" 
                    min="0" 
                    max="10" 
                    placeholder="e.g. 7.5"
                    className="form-input" 
                    value={newJob.minCgpa}
                    onChange={(e) => setNewJob({ ...newJob, minCgpa: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Expected Package (CTC)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $80,000 / year"
                    className="form-input" 
                    value={newJob.ctc}
                    onChange={(e) => setNewJob({ ...newJob, ctc: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Office Location</label>
                <input 
                  type="text"
                  placeholder="e.g. New York, NY (Hybrid)" 
                  className="form-input" 
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description overview</label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Detail job scope and teams..."
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Position Requirements</label>
                <textarea 
                  className="form-textarea" 
                  placeholder="Skills like Java, React, SQL databases..."
                  value={newJob.requirements}
                  onChange={(e) => setNewJob({ ...newJob, requirements: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                Publish Drive Listing
              </button>
            </form>
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="card glass">
            <h4>Job Candidates & Placement Status Workspace</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Review details for applicants from partner institutions. Highlight and choose selection results.
            </p>

            <div className="table-container">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Candidate Info</th>
                    <th>Institution (College)</th>
                    <th>Role Applied</th>
                    <th>CGPA & Profile Details</th>
                    <th>Current Status</th>
                    <th>Status Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {companyApplications.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">No student candidates have applied for your positions yet.</td>
                    </tr>
                  ) : (
                    companyApplications.map(app => (
                      <tr key={app.id}>
                        <td>
                          <strong>{app.student.name}</strong>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{app.student.email}</div>
                        </td>
                        <td>
                          <span>{app.student.institution.name}</span>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{app.student.institution.location || 'N/A'}</div>
                        </td>
                        <td>
                          <strong>{app.job.title}</strong>
                          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>CTC: {app.job.ctc}</div>
                        </td>
                        <td>
                          <div style={{ fontWeight: '600', color: 'var(--primary-color)' }}>CGPA: {app.student.cgpa || 'N/A'}</div>
                          <div style={{ fontSize: '11px', marginTop: '2px' }}>
                            {app.student.skills && (
                              <div style={{ color: 'var(--text-secondary)' }}>Skills: {app.student.skills}</div>
                            )}
                            {app.student.resumeUrl && (
                              <a href={app.student.resumeUrl} target="_blank" rel="noreferrer" className="flex-gap-2" style={{ display: 'inline-flex', marginTop: '4px', fontSize: '11px' }}>
                                View Resume <ExternalLink size={10} />
                              </a>
                            )}
                          </div>
                        </td>
                        <td>
                          {getApplicationStatusBadge(app.status)}
                          {app.message && (
                            <div style={{ fontSize: '11px', color: 'var(--primary-color)', marginTop: '6px', fontStyle: 'italic', maxWidth: '160px', wordBreak: 'break-word', padding: '4px', backgroundColor: '#eff6ff', borderRadius: '4px', border: '1px dashed #bfdbfe' }}>
                              Note: "{app.message}"
                            </div>
                          )}
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {['APPLIED', 'SHORTLISTED'].includes(app.status) && (
                              <input 
                                type="text"
                                placeholder="Add schedule/remarks note..."
                                className="form-input"
                                style={{ width: '100%', minWidth: '160px', padding: '6px 8px', fontSize: '11px' }}
                                value={actionNotes[app.id] || ''}
                                onChange={(e) => setActionNotes({ ...actionNotes, [app.id]: e.target.value })}
                              />
                            )}
                            <div className="flex-gap-2">
                              {app.status === 'APPLIED' && (
                                <>
                                  <button 
                                    onClick={() => handleUpdateApplicationStatus(app.id, 'SHORTLISTED')} 
                                    className="btn btn-outline" 
                                    style={{ color: 'var(--warning-color)', borderColor: 'var(--warning-color)', padding: '4px 8px', fontSize: '12px' }}
                                  >
                                    Shortlist
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateApplicationStatus(app.id, 'REJECTED')} 
                                    className="btn btn-outline" 
                                    style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)', padding: '4px 8px', fontSize: '12px' }}
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                              {app.status === 'SHORTLISTED' && (
                                <>
                                  <button 
                                    onClick={() => handleUpdateApplicationStatus(app.id, 'PLACED')} 
                                    className="btn btn-success" 
                                    style={{ padding: '4px 8px', fontSize: '12px' }}
                                  >
                                    Place Student
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateApplicationStatus(app.id, 'REJECTED')} 
                                    className="btn btn-outline" 
                                    style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)', padding: '4px 8px', fontSize: '12px' }}
                                  >
                                    Reject
                                  </button>
                                </>
                              )}
                              {(app.status === 'REJECTED' || app.status === 'PLACED') && (
                                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Status is Finalized</span>
                              )}
                            </div>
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

export default CompanyDashboard;
