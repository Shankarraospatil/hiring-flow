package com.example.hire_backend.repository;

import com.example.hire_backend.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {
    Optional<Company> findByUsername(String username);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
