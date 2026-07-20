import React from 'react';
import { 
  Users, 
  Award, 
  CheckCircle, 
  Briefcase, 
  Plus, 
  Trash2 
} from 'lucide-react';

function InstitutionDashboard({
  activeTab,
  setActiveTab,
  stats,
  students,
  newStudent,
  setNewStudent,
  handleCreateStudent,
  handleDeleteStudent,
  institutionApplications = [],
  getApplicationStatusBadge
}) {
  const companyWiseStats = React.useMemo(() => {
    const map = {};
    institutionApplications.forEach(app => {
      if (!app.job || !app.job.company) return;
      const compName = app.job.company.name;
      if (!map[compName]) {
        map[compName] = { applied: 0, shortlisted: 0, placed: 0, rejected: 0 };
      }
      map[compName].applied++;
      if (app.status === 'SHORTLISTED') map[compName].shortlisted++;
      if (app.status === 'PLACED') map[compName].placed++;
      if (app.status === 'REJECTED') map[compName].rejected++;
    });
    return Object.entries(map).map(([company, stats]) => ({ company, ...stats }));
  }, [institutionApplications]);

  return (
    <div className="dashboard-container fade-in">
      {/* Sidebar */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-brand">
          <Briefcase size={20} color="var(--primary-color)" />
          <h4>College Workspace</h4>
        </div>
        <div className="sidebar-menu">
          <button 
            className={`sidebar-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview Stats
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'manage-students' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage-students')}
          >
            Student Credentials
          </button>
          <button 
            className={`sidebar-link ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Placement Tracking
          </button>
        </div>
      </aside>

      {/* Main Panel Content */}
      <section className="dashboard-body">
        {activeTab === 'overview' && (
          <div>
            <div className="dashboard-title">
              <h2>Institution Intelligence Center</h2>
              <p>Real-time analytics for collegiate enrollment & corporate placement metrics</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card card glass">
                <div style={{ color: 'var(--primary-color)' }}><Users size={28} /></div>
                <div>
                  <h3>{stats.totalStudents}</h3>
                  <p>Enrolled Candidates</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--warning-color)' }}><Award size={28} /></div>
                <div>
                  <h3>{stats.shortlistedStudents}</h3>
                  <p>Shortlists Received</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--success-color)' }}><CheckCircle size={28} /></div>
                <div>
                  <h3>{stats.placedStudents}</h3>
                  <p>Placed Students</p>
                </div>
              </div>
              <div className="metric-card card glass">
                <div style={{ color: 'var(--secondary-color)' }}><Briefcase size={28} /></div>
                <div>
                  <h3>{stats.totalJobs}</h3>
                  <p>Active Job Roles</p>
                </div>
              </div>
            </div>

            <div className="card glass" style={{ marginTop: '24px' }}>
              <h4>College Placement Rate Overview</h4>
              <div className="chart-bar-container">
                <div 
                  className="chart-bar-fill"
                  style={{ 
                    width: stats.totalStudents > 0 
                      ? `${(stats.placedStudents / stats.totalStudents) * 100}%` 
                      : '0%' 
                  }}
                ></div>
              </div>
              <p style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {stats.totalStudents > 0 
                  ? `${((stats.placedStudents / stats.totalStudents) * 100).toFixed(1)}%` 
                  : '0%'
                } of registered students hired out of total candidate pool.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'manage-students' && (
          <div className="manage-grid">
            {/* Left: Add Student Credentials Form */}
            <div className="card glass">
              <h4>Create Student Credentials</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Add names, email, and performance metrics to generate their login usernames and passwords.
              </p>

              <form onSubmit={handleCreateStudent}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text"
                    className="form-input"
                    placeholder="e.g. John Doe"
                    required
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                  />
                </div>
                
                <div className="form-group">
                  <label className="form-label">Student Email</label>
                  <input 
                    type="email"
                    className="form-input"
                    placeholder="e.g. john@oxford.edu"
                    value={newStudent.email}
                    onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                  />
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Department / Major</label>
                    <input 
                      type="text"
                      className="form-input"
                      placeholder="e.g. CSE, EEE"
                      value={newStudent.department}
                      onChange={(e) => setNewStudent({ ...newStudent, department: e.target.value })}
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
                      placeholder="e.g. 8.4"
                      value={newStudent.cgpa}
                      onChange={(e) => setNewStudent({ ...newStudent, cgpa: e.target.value })}
                    />
                  </div>
                </div>

                <div className="generated-credentials-box">
                  <h5>Generated Login Credentials</h5>
                  <div className="credential-row">
                    <strong>Username: </strong> 
                    <span>{newStudent.username || '...'}</span>
                  </div>
                  <div className="credential-row">
                    <strong>Password: </strong> 
                    <span>{newStudent.password || '...'}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px' }}>
                  <Plus size={16} /> Save & Generate Account
                </button>
              </form>
            </div>

            {/* Right: Roster list */}
            <div className="card glass">
              <h4>Student Accounts & Credentials List</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Displaying logins for this institution. Copy and hand these credentials over to students details.
              </p>

              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Name / Email</th>
                      <th>Dept / CGPA</th>
                      <th>Username / Password</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="text-center">No students registered yet in this college.</td>
                      </tr>
                    ) : (
                      students.map(s => (
                        <tr key={s.id}>
                          <td>
                            <strong>{s.name}</strong>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.email || 'N/A'}</div>
                          </td>
                          <td>
                            <span>{s.department || 'N/A'}</span>
                            <div style={{ fontSize: '11px', color: 'var(--primary-color)', fontWeight: '600' }}>CGPA: {s.cgpa || '0.0'}</div>
                          </td>
                          <td>
                            <div className="credential-tag">U: {s.username}</div>
                            <div className="credential-tag">P: {s.password}</div>
                          </td>
                          <td>
                            <button onClick={() => handleDeleteStudent(s.id)} className="btn btn-outline" style={{ color: 'var(--danger-color)', padding: '6px' }}>
                              <Trash2 size={15} />
                            </button>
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

        {activeTab === 'applications' && (
          <div>
            <div className="dashboard-title">
              <h2>Placement Audit & Company Statistics</h2>
              <p>Observe which students have applied to which companies and track real-time recruitment statuses.</p>
            </div>

            {/* Aggregated Company Statistics Table */}
            <div className="card glass" style={{ marginBottom: '24px' }}>
              <h4>Corporate Placement Recruitment Statistics (Company Wise)</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Summary of student application outcomes from your institution sorted per recruiter company.
              </p>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Company Name</th>
                      <th>Applied Candidates</th>
                      <th>Shortlisted Count</th>
                      <th>Final Offers (Placed)</th>
                      <th>Rejected Count</th>
                    </tr>
                  </thead>
                  <tbody>
                    {companyWiseStats.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center">No active student applications yet. Go to "Student Credentials" to make accounts first.</td>
                      </tr>
                    ) : (
                      companyWiseStats.map(stat => (
                        <tr key={stat.company}>
                          <td><strong>{stat.company}</strong></td>
                          <td><span className="badge badge-applied">{stat.applied}</span></td>
                          <td><span className="badge badge-shortlisted">{stat.shortlisted}</span></td>
                          <td style={{ color: 'var(--success-color)', fontWeight: '600' }}>{stat.placed}</td>
                          <td style={{ color: 'var(--danger-color)', fontWeight: '600' }}>{stat.rejected}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Complete Auditable Roster Table */}
            <div className="card glass">
              <h4>Granular Candidate Application Logs</h4>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                A granular audit log showing precisely which students submitted applications to which companies.
              </p>
              <div className="table-container">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Company & Position</th>
                      <th>Student CGPA</th>
                      <th>Date Applied</th>
                      <th>Status Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {institutionApplications.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center">No application records logged yet.</td>
                      </tr>
                    ) : (
                      institutionApplications.map(app => (
                        <tr key={app.id}>
                          <td>
                            <strong>{app.student.name}</strong>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{app.student.email}</div>
                          </td>
                          <td>
                            <strong>{app.job.company.name}</strong>
                            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{app.job.title}</div>
                          </td>
                          <td>
                            <span>{app.student.cgpa || '0.0'}</span>
                          </td>
                          <td>
                            <span>{new Date(app.appliedAt).toLocaleDateString()}</span>
                          </td>
                          <td>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                              {getApplicationStatusBadge(app.status)}
                              {app.message && (
                                <div style={{ fontSize: '11px', color: '#1e3a8a', backgroundColor: '#eff6ff', border: '1px dashed #bfdbfe', borderRadius: '4px', padding: '4px 6px', marginTop: '4px', maxWidth: '200px', wordBreak: 'break-word' }}>
                                  <strong>Recruiter Msg:</strong> "{app.message}"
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
          </div>
        )}
      </section>
    </div>
  );
}

export default InstitutionDashboard;
