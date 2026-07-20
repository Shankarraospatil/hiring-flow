package com.example.hire_backend.repository;

import com.example.hire_backend.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentId(Long studentId);
    List<Application> findByJobId(Long jobId);
    List<Application> findByJobCompanyId(Long companyId);
    List<Application> findByStudentInstitutionId(Long institutionId);
    boolean existsByStudentIdAndJobId(Long studentId, Long jobId);
    long countByStudentId(Long studentId);
    long countByJobCompanyId(Long companyId);
    long countByJobCompanyIdAndStatus(Long companyId, String status);
    long countByStudentInstitutionIdAndStatus(Long institutionId, String status);
}
