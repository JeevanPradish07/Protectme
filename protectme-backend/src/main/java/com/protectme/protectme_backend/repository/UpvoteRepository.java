package com.protectme.protectme_backend.repository;

import com.protectme.protectme_backend.model.Report;
import com.protectme.protectme_backend.model.Upvote;
import com.protectme.protectme_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UpvoteRepository extends JpaRepository<Upvote, Long> {
    boolean existsByReportAndUser(Report report, User user);
    long countByReport(Report report);
    Optional<Upvote> findByReportAndUser(Report report, User user);
    void deleteByReport(Report report);
}