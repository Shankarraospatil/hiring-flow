package com.example.hire_backend.controller;

import com.example.hire_backend.model.Company;
import com.example.hire_backend.model.Job;
import com.example.hire_backend.model.Application;
import com.example.hire_backend.repository.CompanyRepository;
import com.example.hire_backend.repository.JobRepository;
import com.example.hire_backend.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "*")
public class CompanyController {

    private final CompanyRepository companyRepository;
    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;

    @Autowired
    public CompanyController(CompanyRepository companyRepository,
                             JobRepository jobRepository,
                             ApplicationRepository applicationRepository) {
        this.companyRepository = companyRepository;
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCompany(@PathVariable("id") Long id) {
        Optional<Company> comp = companyRepository.findById(id);
        if (comp.isPresent()) {
            return ResponseEntity.ok(comp.get());
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/{companyId}/jobs")
    public ResponseEntity<List<Job>> getCompanyJobs(@PathVariable("companyId") Long companyId) {
        List<Job> jobs = jobRepository.findByCompanyId(companyId);
        return ResponseEntity.ok(jobs);
    }

    @PostMapping("/{companyId}/jobs")
    public ResponseEntity<?> postJob(@PathVariable("companyId") Long companyId, @RequestBody Job job) {
        Optional<Company> compOpt = companyRepository.findById(companyId);
        if (compOpt.isEmpty()) {
            return ResponseEntity.badRequest().body("Company not found!");
        }
        job.setCompany(compOpt.get());
        Job saved = jobRepository.save(job);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{companyId}/applications")
    public ResponseEntity<List<Application>> getCompanyApplications(@PathVariable("companyId") Long companyId) {
        List<Application> applications = applicationRepository.findByJobCompanyId(companyId);
        return ResponseEntity.ok(applications);
    }

    @PutMapping("/{companyId}/applications/{applicationId}/status")
    public ResponseEntity<?> updateApplicationStatus(@PathVariable("companyId") Long companyId,
                                                     @PathVariable("applicationId") Long applicationId,
                                                     @RequestParam("status") String status,
                                                     @RequestParam(value = "message", required = false) String message) {
        Optional<Application> appOpt = applicationRepository.findById(applicationId);
        if (appOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Application application = appOpt.get();
        if (!application.getJob().getCompany().getId().equals(companyId)) {
            return ResponseEntity.badRequest().body("Application does not belong to this company!");
        }

        application.setStatus(status.toUpperCase());
        if (message != null && !message.trim().isEmpty()) {
            application.setMessage(message);
        }
        Application saved = applicationRepository.save(application);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{companyId}/stats")
    public ResponseEntity<?> getStats(@PathVariable("companyId") Long companyId) {
        long totalJobs = jobRepository.countByCompanyId(companyId);
        long totalApplicants = applicationRepository.countByJobCompanyId(companyId);
        long shortlisted = applicationRepository.countByJobCompanyIdAndStatus(companyId, "SHORTLISTED");
        long placed = applicationRepository.countByJobCompanyIdAndStatus(companyId, "PLACED");

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalJobs", totalJobs);
        stats.put("totalApplicants", totalApplicants);
        stats.put("shortlisted", shortlisted);
        stats.put("placed", placed);

        return ResponseEntity.ok(stats);
    }
}
