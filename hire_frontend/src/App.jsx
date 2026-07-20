import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  LogOut 
} from 'lucide-react';
import './App.css';

// Import Modular Page Components
import Landing from './pages/Landing';
import Login from './pages/Login';
import RegisterInstitution from './pages/RegisterInstitution';
import RegisterCompany from './pages/RegisterCompany';
import InstitutionDashboard from './pages/InstitutionDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import StudentDashboard from './pages/StudentDashboard';

import { API_BASE } from './config';

function App() {
  // Navigation & User State
  const [view, setView] = useState('landing'); // landing, login, register-institution, register-company, dashboard
  const [role, setRole] = useState('STUDENT'); // STUDENT, INSTITUTION, COMPANY
  const [user, setUser] = useState(null); // id, username, name, role
  
  // Form input states
  const [loginForm, setLoginForm] = useState({ username: '', password: '', role: 'STUDENT' });
  const [institutionRegister, setInstitutionRegister] = useState({ name: '', email: '', username: '', password: '', location: '', contactNumber: '' });
  const [companyRegister, setCompanyRegister] = useState({ name: '', email: '', username: '', password: '', industry: '', website: '' });
  
  // Dashboard Specific States
  const [activeTab, setActiveTab] = useState('overview'); // overview, manage-students, post-job, view-jobs, applications
  const [stats, setStats] = useState({ totalStudents: 0, shortlistedStudents: 0, placedStudents: 0, totalJobs: 0, totalApplicants: 0, shortlisted: 0, placed: 0 });
  const [alert, setAlert] = useState({ type: '', message: '' });

  // Institution Dashboard Data
  const [students, setStudents] = useState([]);
  const [newStudent, setNewStudent] = useState({ name: '', email: '', department: '', cgpa: '', username: '', password: '' });

  // Company Dashboard Data
  const [companyJobs, setCompanyJobs] = useState([]);
  const [newJob, setNewJob] = useState({ title: '', role: '', description: '', requirements: '', minCgpa: '', ctc: '', location: '' });
  const [companyApplications, setCompanyApplications] = useState([]);
  const [actionNotes, setActionNotes] = useState({});

  // Student Dashboard Data
  const [studentProfile, setStudentProfile] = useState({ name: '', email: '', department: '', cgpa: '', skills: '', resumeUrl: '', password: '' });
  const [allJobs, setAllJobs] = useState([]);
  const [studentApplications, setStudentApplications] = useState([]);
  const [institutionApplications, setInstitutionApplications] = useState([]);

  // Auto-generate credentials for student when institution updates name/department in the form
  useEffect(() => {
    if (newStudent.name && view === 'dashboard' && role === 'INSTITUTION') {
      const cleanName = newStudent.name.toLowerCase().replace(/\s+/g, '');
      const randomNum = Math.floor(100 + Math.random() * 900);
      setNewStudent(prev => ({
        ...prev,
        username: `${cleanName}${randomNum}`,
        password: `pass_${cleanName}`
      }));
    }
  }, [newStudent.name, view, role]);

  // Alert self-dismissal
  useEffect(() => {
    if (alert.message) {
      const timer = setTimeout(() => setAlert({ type: '', message: '' }), 5000);
      return () => clearTimeout(timer);
    }
  }, [alert]);

  // Load Dashboard Data based on user role
  useEffect(() => {
    if (user && view === 'dashboard') {
      fetchDashboardData();
    }
  }, [user, view, activeTab]);

  const triggerAlert = (type, message) => {
    setAlert({ type, message });
  };

  const fetchDashboardData = async () => {
    try {
      if (role === 'INSTITUTION') {
        const resStats = await fetch(`${API_BASE}/institutions/${user.id}/stats`);
        if (resStats.ok) {
          const s = await resStats.json();
          setStats(s);
        }
        const resStudents = await fetch(`${API_BASE}/institutions/${user.id}/students`);
        if (resStudents.ok) {
          const list = await resStudents.json();
          setStudents(list);
        }
        const resApps = await fetch(`${API_BASE}/institutions/${user.id}/applications`);
        if (resApps.ok) {
          const list = await resApps.json();
          setInstitutionApplications(list);
        }
      } else if (role === 'COMPANY') {
        const resStats = await fetch(`${API_BASE}/companies/${user.id}/stats`);
        if (resStats.ok) {
          const s = await resStats.json();
          setStats(prev => ({ ...prev, ...s }));
        }
        const resJobs = await fetch(`${API_BASE}/companies/${user.id}/jobs`);
        if (resJobs.ok) {
          const list = await resJobs.json();
          setCompanyJobs(list);
        }
        const resApps = await fetch(`${API_BASE}/companies/${user.id}/applications`);
        if (resApps.ok) {
          const list = await resApps.json();
          setCompanyApplications(list);
        }
      } else if (role === 'STUDENT') {
        const resStudent = await fetch(`${API_BASE}/students/${user.id}`);
        if (resStudent.ok) {
          const data = await resStudent.json();
          setStudentProfile({
            name: data.name || '',
            email: data.email || '',
            department: data.department || '',
            cgpa: data.cgpa || 0.0,
            skills: data.skills || '',
            resumeUrl: data.resumeUrl || '',
            password: data.password || ''
          });
        }
        const resJobs = await fetch(`${API_BASE}/students/jobs`);
        if (resJobs.ok) {
          const list = await resJobs.json();
          setAllJobs(list);
        }
        const resApps = await fetch(`${API_BASE}/students/${user.id}/applications`);
        if (resApps.ok) {
          const list = await resApps.json();
          setStudentApplications(list);
        }
      }
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    }
  };

  // Auth Operations
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setUser({ id: data.id, username: data.username, name: data.name });
        setRole(data.role);
        setView('dashboard');
        setActiveTab('overview');
        triggerAlert('success', `Welcome back, ${data.name}!`);
      } else {
        triggerAlert('danger', data.message || "Failed to log in.");
      }
    } catch (err) {
      triggerAlert('danger', "Backend server disconnected. Ensure backend compiles and MySQL is running.");
    }
  };

  const handleRegisterInstitution = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/auth/register/institution`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(institutionRegister)
      });
      if (res.ok) {
        triggerAlert('success', "College registered successfully! Login to create student accounts.");
        setLoginForm({ username: institutionRegister.username, password: institutionRegister.password, role: 'INSTITUTION' });
        setView('login');
      } else {
        const errText = await res.text();
        triggerAlert('danger', errText || "Credentials mismatch or duplicate registration.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error or database failure. Ensure MySQL tables exist.");
    }
  };

  const handleRegisterCompany = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/auth/register/company`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(companyRegister)
      });
      if (res.ok) {
        triggerAlert('success', "Company registered successfully! Log in to list placement offers.");
        setLoginForm({ username: companyRegister.username, password: companyRegister.password, role: 'COMPANY' });
        setView('login');
      } else {
        const errText = await res.text();
        triggerAlert('danger', errText || "Credentials mismatch or duplicate registration.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error or database failure.");
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('landing');
    triggerAlert('success', "Logged out successfully!");
  };

  // Institution Operations
  const handleCreateStudent = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/institutions/${user.id}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newStudent,
          cgpa: parseFloat(newStudent.cgpa) || 0.0
        })
      });
      if (res.ok) {
        triggerAlert('success', `Student '${newStudent.name}' credentials generated successfully!`);
        setNewStudent({ name: '', email: '', department: '', cgpa: '', username: '', password: '' });
        fetchDashboardData();
      } else {
        const errText = await res.text();
        triggerAlert('danger', errText || "Failed to create student account.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error creating student.");
    }
  };

  const handleDeleteStudent = async (studId) => {
    if (!window.confirm("Are you sure you want to delete this student account?")) return;
    try {
      const res = await fetch(`${API_BASE}/institutions/${user.id}/students/${studId}`, { method: 'DELETE' });
      if (res.ok) {
        triggerAlert('success', "Student credentials deleted successfully.");
        fetchDashboardData();
      } else {
        triggerAlert('danger', "Failed to delete student.");
      }
    } catch (err) {
      triggerAlert('danger', "Error connecting to servers.");
    }
  };

  // Company Operations
  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/companies/${user.id}/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newJob,
          minCgpa: parseFloat(newJob.minCgpa) || 0.0
        })
      });
      if (res.ok) {
        triggerAlert('success', "New job opening posted successfully!");
        setNewJob({ title: '', role: '', description: '', requirements: '', minCgpa: '', ctc: '', location: '' });
        setActiveTab('overview');
        fetchDashboardData();
      } else {
        triggerAlert('danger', "Failed to publish job opening.");
      }
    } catch (err) {
      triggerAlert('danger', "Server error publishing job.");
    }
  };

  const handleUpdateApplicationStatus = async (appId, status) => {
    const msg = actionNotes[appId] || '';
    try {
      const res = await fetch(`${API_BASE}/companies/${user.id}/applications/${appId}/status?status=${status}&message=${encodeURIComponent(msg)}`, {
        method: 'PUT'
      });
      if (res.ok) {
        triggerAlert('success', `Application status updated to ${status}!`);
        setActionNotes(prev => {
          const copy = { ...prev };
          delete copy[appId];
          return copy;
        });
        fetchDashboardData();
      } else {
        triggerAlert('danger', "Failed to update profile status.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error updating status.");
    }
  };

  // Student Operations
  const handleUpdateStudentProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_BASE}/students/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...studentProfile,
          cgpa: parseFloat(studentProfile.cgpa) || 0.0
        })
      });
      if (res.ok) {
        triggerAlert('success', "Placement profile updated successfully!");
        fetchDashboardData();
      } else {
        triggerAlert('danger', "Failed to update profile criteria.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error connecting to student services.");
    }
  };

  const handleApplyJob = async (jobId) => {
    try {
      const res = await fetch(`${API_BASE}/students/${user.id}/apply/${jobId}`, { method: 'POST' });
      if (res.ok) {
        triggerAlert('success', "Applied for placement opportunity successfully!");
        fetchDashboardData();
      } else {
        const errText = await res.text();
        triggerAlert('danger', errText || "Eligibility check failed.");
      }
    } catch (err) {
      triggerAlert('danger', "Network error submitting application.");
    }
  };

  // Helper check if student has applied to a custom job
  const checkHasApplied = (jobId) => {
    return studentApplications.some(app => app.job.id === jobId);
  };

  const getApplicationStatusBadge = (status) => {
    switch (status) {
      case 'APPLIED': return <span className="badge badge-applied">Applied</span>;
      case 'SHORTLISTED': return <span className="badge badge-shortlisted">Shortlisted</span>;
      case 'REJECTED': return <span className="badge badge-rejected">Rejected</span>;
      case 'PLACED': return <span className="badge badge-placed">Placed</span>;
      default: return <span className="badge badge-applied">{status}</span>;
    }
  };

  return (
    <div className="app-container fade-in">
      {/* Top Banner Alert System */}
      {alert.message && (
        <div className={`global-alert glass ${alert.type}`}>
          <div className="flex-gap-2">
            {alert.type === 'success' && <CheckCircle size={18} color="var(--success-color)" />}
            {alert.type === 'danger' && <XCircle size={18} color="var(--danger-color)" />}
            <span style={{ fontSize: '14px', fontWeight: '500' }}>{alert.message}</span>
          </div>
        </div>
      )}

      {/* Main Header / Navigation */}
      <header className="header glass">
        <div className="header-logo" onClick={() => setView('landing')}>
          <div className="logo-icon">H</div>
          <div>
            <h3>HiringFlow</h3>
            <p>Placement Assistance Desk Summary</p>
          </div>
        </div>

        <nav className="header-nav">
          {user ? (
            <div className="flex-gap-4">
              <div className="user-profile-summary">
                <span className="user-avatar">{role.charAt(0)}</span>
                <div style={{ textAlign: 'left' }}>
                  <p className="user-name">{user.name}</p>
                  <p className="user-role-badge">{role}</p>
                </div>
              </div>
              <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '6px 12px' }}>
                <LogOut size={16} /> Logout
              </button>
            </div>
          ) : (
            <div className="flex-gap-2">
              {view !== 'landing' && (
                <button onClick={() => setView('landing')} className="btn btn-secondary">Home</button>
              )}
              {view !== 'login' && (
                <button onClick={() => { setView('login'); setLoginForm({ username: '', password: '', role: 'STUDENT' }); }} className="btn btn-primary">Login Workspace</button>
              )}
            </div>
          )}
        </nav>
      </header>

      {/* Main Body Layout with Router Pages */}
      <main className="main-content">
        
        {view === 'landing' && (
          <Landing setView={setView} setLoginForm={setLoginForm} />
        )}

        {view === 'login' && (
          <Login 
            loginForm={loginForm} 
            setLoginForm={setLoginForm} 
            handleLogin={handleLogin} 
            setView={setView} 
          />
        )}

        {view === 'register-institution' && (
          <RegisterInstitution 
            institutionRegister={institutionRegister}
            setInstitutionRegister={setInstitutionRegister}
            handleRegisterInstitution={handleRegisterInstitution}
            setView={setView}
            setLoginForm={setLoginForm}
          />
        )}

        {view === 'register-company' && (
          <RegisterCompany 
            companyRegister={companyRegister}
            setCompanyRegister={setCompanyRegister}
            handleRegisterCompany={handleRegisterCompany}
            setView={setView}
            setLoginForm={setLoginForm}
          />
        )}

        {view === 'dashboard' && role === 'INSTITUTION' && (
          <InstitutionDashboard 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            stats={stats}
            students={students}
            newStudent={newStudent}
            setNewStudent={setNewStudent}
            handleCreateStudent={handleCreateStudent}
            handleDeleteStudent={handleDeleteStudent}
            institutionApplications={institutionApplications}
            getApplicationStatusBadge={getApplicationStatusBadge}
          />
        )}

        {view === 'dashboard' && role === 'COMPANY' && (
          <CompanyDashboard 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            stats={stats}
            companyJobs={companyJobs}
            newJob={newJob}
            setNewJob={setNewJob}
            handlePostJob={handlePostJob}
            companyApplications={companyApplications}
            handleUpdateApplicationStatus={handleUpdateApplicationStatus}
            getApplicationStatusBadge={getApplicationStatusBadge}
            actionNotes={actionNotes}
            setActionNotes={setActionNotes}
          />
        )}

        {view === 'dashboard' && role === 'STUDENT' && (
          <StudentDashboard 
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            studentProfile={studentProfile}
            setStudentProfile={setStudentProfile}
            handleUpdateStudentProfile={handleUpdateStudentProfile}
            user={user}
            studentApplications={studentApplications}
            allJobs={allJobs}
            checkHasApplied={checkHasApplied}
            handleApplyJob={handleApplyJob}
            getApplicationStatusBadge={getApplicationStatusBadge}
          />
        )}

      </main>
    </div>
  );
}

export default App;
