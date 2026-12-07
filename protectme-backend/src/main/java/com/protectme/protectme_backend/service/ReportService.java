package com.protectme.protectme_backend.service;

import com.protectme.protectme_backend.dto.ReportRequest;
import com.protectme.protectme_backend.dto.ReportResponse;
import com.protectme.protectme_backend.model.Report;
import com.protectme.protectme_backend.model.Upvote;
import com.protectme.protectme_backend.model.User;
import com.protectme.protectme_backend.repository.ReportRepository;
import com.protectme.protectme_backend.repository.UpvoteRepository;
import com.protectme.protectme_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final UpvoteRepository upvoteRepository;

    private User currentUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found"));
    }

    private Report findReport(Long id) {
        return reportRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Report not found"));
    }

    private boolean contains(String value, String query) {
        return value != null && value.toLowerCase().contains(query);
    }

    private ReportResponse toResponse(Report r, User me) {
        return new ReportResponse(
                r.getId(),
                r.getTitle(),
                r.getDescription(),
                r.getScamType(),
                r.getRegion(),
                r.getContactOrLink(),
                r.getCreatedAt(),
                r.getCreatedBy().getName(),
                upvoteRepository.countByReport(r),
                upvoteRepository.existsByReportAndUser(r, me),
                r.getCreatedBy().getId().equals(me.getId()));
    }

    public List<ReportResponse> list(String type, String region, String search, String email) {
        User me = currentUser(email);
        String t = type == null ? "" : type.trim();
        String reg = region == null ? "" : region.trim().toLowerCase();
        String q = search == null ? "" : search.trim().toLowerCase();

        return reportRepository.findAllByOrderByCreatedAtDesc().stream()
                .filter(r -> t.isEmpty()
                        || (r.getScamType() != null && r.getScamType().name().equalsIgnoreCase(t)))
                .filter(r -> reg.isEmpty() || contains(r.getRegion(), reg))
                .filter(r -> q.isEmpty()
                        || contains(r.getTitle(), q)
                        || contains(r.getDescription(), q)
                        || contains(r.getContactOrLink(), q))
                .map(r -> toResponse(r, me))
                .toList();
    }

    public List<ReportResponse> mine(String email) {
        User me = currentUser(email);
        return reportRepository.findByCreatedByOrderByCreatedAtDesc(me).stream()
                .map(r -> toResponse(r, me))
                .toList();
    }

    public ReportResponse get(Long id, String email) {
        return toResponse(findReport(id), currentUser(email));
    }

    public ReportResponse create(ReportRequest req, String email) {
        User me = currentUser(email);
        Report report = new Report();
        report.setTitle(req.title());
        report.setDescription(req.description());
        report.setScamType(req.scamType());
        report.setRegion(req.region());
        report.setContactOrLink(req.contactOrLink());
        report.setCreatedBy(me);
        return toResponse(reportRepository.save(report), me);
    }

    @Transactional
    public void delete(Long id, String email) {
        User me = currentUser(email);
        Report report = findReport(id);
        boolean owner = report.getCreatedBy().getId().equals(me.getId());
        if (!owner && me.getRole() != User.Role.ADMIN) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can only delete your own reports");
        }
        upvoteRepository.deleteByReport(report);
        reportRepository.delete(report);
    }

    @Transactional
    public ReportResponse toggleUpvote(Long id, String email) {
        User me = currentUser(email);
        Report report = findReport(id);
        if (report.getCreatedBy().getId().equals(me.getId())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "You cannot upvote your own report");
        }
        Optional<Upvote> existing = upvoteRepository.findByReportAndUser(report, me);
        if (existing.isPresent()) {
            upvoteRepository.delete(existing.get());
        } else {
            upvoteRepository.save(new Upvote(null, report, me));
        }
        return toResponse(report, me);
    }
}