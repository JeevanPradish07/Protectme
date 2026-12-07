package com.protectme.protectme_backend.repository;

import com.protectme.protectme_backend.model.Report;
import com.protectme.protectme_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportRepository extends JpaRepository<Report, Long> {
    List<Report> findAllByOrderByCreatedAtDesc();
    List<Report> findByCreatedByOrderByCreatedAtDesc(User user);
}