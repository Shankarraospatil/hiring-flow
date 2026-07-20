package com.example.hire_backend.controller;

import com.example.hire_backend.model.Student;
import com.example.hire_backend.model.Job;
import com.example.hire_backend.model.Application;
import com.example.hire_backend.repository.StudentRepository;
import com.example.hire_backend.repository.JobRepository;
import com.example.hire_backend.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Autowired
    public StudentController(StudentRepository studentRepository,
                             JobRepository jobRepository,
                             ApplicationRepository applicationRepository) {
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudent(@PathVariable("id") Long id) {
        Optional<Student> studentOpt = studentRepository.findById(id);
        if (studentOpt.isPresent()) {
            return ResponseEntity.ok(studentOpt.get());
        }
        return ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProfile(@PathVariable("id") Long id, @RequestBody Student updatedData) {
        Optional<Student> studentOpt = studentRepository.findById(id);
        if (studentOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Student student = studentOpt.get();
        // Update editable fields
        if (updatedData.getName() != null) student.setName(updatedData.getName());
        if (updatedData.getEmail() != null) student.setEmail(updatedData.getEmail());
        if (updatedData.getDepartment() != null) student.setDepartment(updatedData.getDepartment());
        if (updatedData.getCgpa() != null) student.setCgpa(updatedData.getCgpa());
        if (updatedData.getSkills() != null) student.setSkills(updatedData.getSkills());
        if (updatedData.getResumeUrl() != null) student.setResumeUrl(updatedData.getResumeUrl());

        // Password can also be updatable if provided
        if (updatedData.getPassword() != null && !updatedData.getPassword().trim().isEmpty()) {
            student.setPassword(updatedData.getPassword());
        }

        Student saved = studentRepository.save(student);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/jobs")
    public ResponseEntity<List<Job>> getAllJobs() {
        List<Job> jobs = jobRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(jobs);
    }

    @GetMapping("/{id}/applications")
    public ResponseEntity<List<Application>> getStudentApplications(@PathVariable("id") Long id) {
        List<Application> applications = applicationRepository.findByStudentId(id);
        return ResponseEntity.ok(applications);
    }

    @PostMapping("/{studentId}/apply/{jobId}")
    public ResponseEntity<?> applyToJob(@PathVariable("studentId") Long studentId, @PathVariable("jobId") Long jobId) {
        Optional<Student> studentOpt = studentRepository.findById(studentId);
        Optional<Job> jobOpt = jobRepository.findById(jobId);

        if (studentOpt.isEmpty() || jobOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Student or Job not found!");
        }

        Student student = studentOpt.get();
        Job job = jobOpt.get();

        // Check if student meets the minimum CGPA eligibility
        if (job.getMinCgpa() != null && student.getCgpa() != null) {
            if (student.getCgpa() < job.getMinCgpa()) {
                return ResponseEntity.badRequest().body("You do not meet the minimum CGPA criteria for this job!");
            }
        }

        // Check if student has already applied
        if (applicationRepository.existsByStudentIdAndJobId(studentId, jobId)) {
            return ResponseEntity.badRequest().body("You have already applied for this job!");
        }

        Application application = new Application();
        application.setStudent(student);
        application.setJob(job);
        application.setStatus("APPLIED");

        Application saved = applicationRepository.save(application);
        return ResponseEntity.ok(saved);
    }
}
