package com.example.hire_backend.controller;

import com.example.hire_backend.dto.StudentCreateRequest;
import com.example.hire_backend.model.Institution;
import com.example.hire_backend.model.Student;
import com.example.hire_backend.model.Application;
import com.example.hire_backend.repository.ApplicationRepository;
import com.example.hire_backend.repository.InstitutionRepository;
import com.example.hire_backend.repository.StudentRepository;
import com.example.hire_backend.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/institutions")
@CrossOrigin(origins = "*")
public class InstitutionController {

    private final InstitutionRepository institutionRepository;
    private final StudentRepository studentRepository;
    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;

    @Autowired
    public InstitutionController(InstitutionRepository institutionRepository,
                                  StudentRepository studentRepository,
                                  ApplicationRepository applicationRepository,
                                  JobRepository jobRepository) {
        this.institutionRepository = institutionRepository;
        this.studentRepository = studentRepository;
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getInstitution(@PathVariable("id") Long id) {
        Optional<Institution> inst = institutionRepository.findById(id);
        if (inst.isPresent()) {
            return ResponseEntity.ok(inst.get());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{institutionId}/students")
    public ResponseEntity<List<Student>> getStudents(@PathVariable("institutionId") Long institutionId) {
        List<Student> students = studentRepository.findByInstitutionId(institutionId);
        return ResponseEntity.ok(students);
    }

    @PostMapping("/{institutionId}/students")
    public ResponseEntity<?> createStudent(@PathVariable("institutionId") Long institutionId, @RequestBody StudentCreateRequest request) {
        Optional<Institution> instOpt = institutionRepository.findById(institutionId);
        if (instOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Institution not found!");
        }

        if (studentRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.badRequest().body("Student username already exists!");
        }

        Student student = new Student();
        student.setUsername(request.getUsername());
        student.setPassword(request.getPassword());
        student.setName(request.getName());
        student.setEmail(request.getEmail());
        student.setDepartment(request.getDepartment());
        student.setCgpa(request.getCgpa());
        student.setSkills(request.getSkills());
        student.setResumeUrl(request.getResumeUrl());
        student.setInstitution(instOpt.get());

        Student saved = studentRepository.save(student);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{institutionId}/students/{studentId}")
    public ResponseEntity<?> deleteStudent(@PathVariable("institutionId") Long institutionId, @PathVariable("studentId") Long studentId) {
        Optional<Student> studentOpt = studentRepository.findById(studentId);
        if (studentOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        if (!studentOpt.get().getInstitution().getId().equals(institutionId)) {
            return ResponseEntity.badRequest().body("Student does not belong to this institution!");
        }
        studentRepository.deleteById(studentId);
        return ResponseEntity.ok("Student deleted successfully!");
    }

    @GetMapping("/{institutionId}/stats")
    public ResponseEntity<?> getStats(@PathVariable("institutionId") Long institutionId) {
        long totalStudents = studentRepository.countByInstitutionId(institutionId);
        long shortlistedStudents = applicationRepository.countByStudentInstitutionIdAndStatus(institutionId, "SHORTLISTED");
        long placedStudents = applicationRepository.countByStudentInstitutionIdAndStatus(institutionId, "PLACED");
        long totalJobs = jobRepository.count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", totalStudents);
        stats.put("shortlistedStudents", shortlistedStudents);
        stats.put("placedStudents", placedStudents);
        stats.put("totalJobs", totalJobs);

        return ResponseEntity.ok(stats);
    }

    @GetMapping("/{institutionId}/applications")
    public ResponseEntity<List<Application>> getApplications(@PathVariable("institutionId") Long institutionId) {
        List<Application> apps = applicationRepository.findByStudentInstitutionId(institutionId);
        return ResponseEntity.ok(apps);
    }
}
