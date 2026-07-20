package com.example.hire_backend.controller;

import com.example.hire_backend.dto.LoginRequest;
import com.example.hire_backend.dto.LoginResponse;
import com.example.hire_backend.model.Company;
import com.example.hire_backend.model.Institution;
import com.example.hire_backend.model.Student;
import com.example.hire_backend.repository.CompanyRepository;
import com.example.hire_backend.repository.InstitutionRepository;
import com.example.hire_backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final InstitutionRepository institutionRepository;
    private final CompanyRepository companyRepository;
    private final StudentRepository studentRepository;

    @Autowired
    public AuthController(InstitutionRepository institutionRepository,
                          CompanyRepository companyRepository,
                          StudentRepository studentRepository) {
        this.institutionRepository = institutionRepository;
        this.companyRepository = companyRepository;
        this.studentRepository = studentRepository;
    }

    @PostMapping("/register/institution")
    public ResponseEntity<?> registerInstitution(@RequestBody Institution institution) {
        if (institutionRepository.existsByUsername(institution.getUsername())) {
            return ResponseEntity.badRequest().body("Username already taken!");
        }
        if (institutionRepository.existsByEmail(institution.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists!");
        }
        
        Institution saved = institutionRepository.save(institution);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/register/company")
    public ResponseEntity<?> registerCompany(@RequestBody Company company) {
        if (companyRepository.existsByUsername(company.getUsername())) {
            return ResponseEntity.badRequest().body("Username already taken!");
        }
        if (companyRepository.existsByEmail(company.getEmail())) {
            return ResponseEntity.badRequest().body("Email already exists!");
        }

        Company saved = companyRepository.save(company);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
        String role = request.getRole();
        String username = request.getUsername();
        String password = request.getPassword();

        if ("INSTITUTION".equalsIgnoreCase(role)) {
            Optional<Institution> instOpt = institutionRepository.findByUsername(username);
            if (instOpt.isPresent() && instOpt.get().getPassword().equals(password)) {
                Institution inst = instOpt.get();
                return ResponseEntity.ok(new LoginResponse(true, "Login Successful", inst.getId(), inst.getUsername(), inst.getName(), "INSTITUTION"));
            }
        } else if ("COMPANY".equalsIgnoreCase(role)) {
            Optional<Company> compOpt = companyRepository.findByUsername(username);
            if (compOpt.isPresent() && compOpt.get().getPassword().equals(password)) {
                Company comp = compOpt.get();
                return ResponseEntity.ok(new LoginResponse(true, "Login Successful", comp.getId(), comp.getUsername(), comp.getName(), "COMPANY"));
            }
        } else if ("STUDENT".equalsIgnoreCase(role)) {
            Optional<Student> studOpt = studentRepository.findByUsername(username);
            if (studOpt.isPresent() && studOpt.get().getPassword().equals(password)) {
                Student stud = studOpt.get();
                return ResponseEntity.ok(new LoginResponse(true, "Login Successful", stud.getId(), stud.getUsername(), stud.getName(), "STUDENT"));
            }
        }

        return ResponseEntity.badRequest().body(new LoginResponse(false, "Invalid username, password, or role"));
    }
}
