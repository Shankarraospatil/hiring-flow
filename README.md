# Hiring Flow - Collegiate Placement Assistance Platform

Hiring Flow is an elegant, full-stack placement management system designed to streamline communication and automate candidate tracking during college placement drives. The platform acts as a unified bridge connecting **Institutions**, **Students**, and **Corporate Recruiters**.

---

## 🚀 Key Features

### 🏢 Institution Workspace
- **Registration & Account Management**: Institutions can sign up and establish college nodes.
- **Roster & Student Credential Generation**: Rather than self-registration, college administrators create student profiles, generating unique login credentials (usernames and passwords) directly.
- **Placement Tracking & Analytics Center**: 
  - Dynamic company-wise statistics showing aggregate numbers for candidates **Applied**, **Shortlisted**, **Placed**, and **Rejected** from the college.
  - Auditable transaction log displaying every student application record, CGPA checks, submission time, current status, and direct communication notes from company recruiters.

### 💼 Recruiter Workspace
- **Registration & Company Sign-up**: Corporate recruiters can register and curate company profiles.
- **Post Placement Job Drives**: Create job vacancies specifying role group, description, office location, CTC compensation package, and key academic CGPA eligibility thresholds.
- **Applicant Tracking & Notes Messaging**:
  - Filter applicants and update status workflow (Shortlist, Place, Reject).
  - **Remarks / Action Notes**: Pass arbitrary instruction notes or message schedules to students during status updates (e.g., *"join meet at 9"*).

### 🎓 Student Workspace
- **Credential Sign-in**: Secure login using credentials assigned and handed over by the college institution.
- **Placement Profile & Resume Links**: Custom resume link URLs, CGPA scores, contact information, and skill tags.
- **Job Directory Search**: Search positions and filter drives. The system dynamically validates CGPA eligibility requirements.
- **Application Tracking Console**: Tracks interview outcome phases and lists recruiter-sent notes/schedule instructions.

---

## 🛠️ Technology Stack

| Tier | Technology | Description |
|---|---|---|
| **Frontend** | React (Vite), CSS3 Custom Styling, Lucide Icons | Premium glassmorphism design system & micro-animations |
| **Backend** | Spring Boot, JPA / Hibernate, Maven | Robust persistence mapping with explicit REST bind controllers |
| **Database** | MySQL | Persistent entity data store with custom schema relation keys |

---

## 📂 Project Directory Structure

```text
hiring-flow/
├── hire_backend/                  # Spring Boot backend application
│   ├── src/main/java/             # Java source controllers, models, DTOs & repos
│   ├── src/main/resources/        # application.properties DB configs
│   └── pom.xml                    # Maven dependencies build configuration
├── hire_frontend/                 # React frontend application
│   ├── public/                    # Static assets
│   ├── src/                       # Page components (pages/), services & layout styles
│   └── package.json               # Front-end manifest & dev scripts
└── schema.sql                     # Complete MySQL DB initialization script
```

---

## 💾 Database Configuration Setup

1. Open your **MySQL Workbench** or command-line client.
2. Load and run the provided SQL definitions file:
   - [schema.sql](file:///c:/Users/ishwa/OneDrive/Desktop/hiring-flow/schema.sql)
3. If database tables are already initialized, append the communication notes column using the following statement:
   ```sql
   USE hiring_flow_db;
   ALTER TABLE applications ADD COLUMN message VARCHAR(500);
   ```

---

## ⚙️ Running Locally

### 1. Spring Boot Backend
Configure database connection settings inside `hire_backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hiring_flow_db
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
server.port=8095
```
Run compiler build steps and boot server lifecycle:
```bash
cd hire_backend/hire_backend/
mvn spring-boot:run
```
The backend server runs on: `http://localhost:8095`

### 2. React Vite Frontend
Navigate to the frontend folder, configure API target endpoint variables in `src/config.js`, install components dependencies, and start:
```bash
cd hire_frontend/
npm install
npm run dev
```
The client local dev client URL is typically styled on: `http://localhost:5173`

---

## 📡 API Spec Breakdown

| Method | Endpoint | Description |
|---|---|---|
| **Auth** | `POST /api/auth/login` | Validates credentials for Institution, Student, or Company |
| **Institution** | `POST /api/institutions/register` | Register a new college portal |
| | `GET /api/institutions/{id}/stats` | Retrieve enrollment & placement ratios |
| | `POST /api/institutions/{id}/students` | College creates student login credentials |
| | `GET /api/institutions/{id}/applications` | Placement Tracking workspace data endpoint |
| **Company** | `POST /api/companies/register` | Register recruitment agency profile |
| | `POST /api/companies/{id}/jobs` | Publish an active placement drive listing |
| | `PUT /api/companies/{companyId}/applications/{appId}/status?status=X&message=Y` | Update application status & attach custom notes |
| **Student** | `PUT /api/students/{id}/profile` | Students update custom information profiles |
| | `POST /api/students/{id}/apply?jobId=X` | Apply to eligible placement drives |
