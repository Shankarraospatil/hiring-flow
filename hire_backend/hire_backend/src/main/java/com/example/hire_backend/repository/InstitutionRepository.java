package com.example.hire_backend.repository;

import com.example.hire_backend.model.Institution;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface InstitutionRepository extends JpaRepository<Institution, Long> {
    Optional<Institution> findByUsername(String username);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
