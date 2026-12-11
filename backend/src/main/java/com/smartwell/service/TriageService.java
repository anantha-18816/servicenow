package com.smartwell.service;

import com.smartwell.entity.Category;
import com.smartwell.entity.Department;
import com.smartwell.entity.Priority;
import com.smartwell.repository.DepartmentRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class TriageService {

    private final DepartmentRepository departmentRepository;

    public TriageService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    public TriageResult evaluate(String subject, String description, Category category) {
        String text = ((subject == null ? "" : subject) + " " + (description == null ? "" : description)).toLowerCase(Locale.ROOT);

        Priority priority = assessPriority(text);
        Department suggested = suggestDepartment(category);
        boolean humanReviewRequired = determineHumanReview(category, priority, text);
        String explanation = buildExplanation(category, suggested, priority, humanReviewRequired, text);

        return new TriageResult(suggested, priority, humanReviewRequired, explanation);
    }

    Priority assessPriority(String text) {
        if (containsAny(text, URGENT_INDICATORS)) {
            return Priority.URGENT;
        }
        if (containsAny(text, HIGH_INDICATORS)) {
            return Priority.HIGH;
        }
        return Priority.MEDIUM;
    }

    Department suggestDepartment(Category category) {
        String targetName = mapCategoryToDepartmentName(category);
        Optional<Department> match = departmentRepository.findByNameIgnoreCase(targetName)
                .filter(Department::isActive);
        if (match.isPresent()) {
            return match.get();
        }
        // safe fallback to an active general services department
        return departmentRepository.findByNameIgnoreCase("General Student Services")
                .filter(Department::isActive)
                .orElse(null);
    }

    boolean determineHumanReview(Category category, Priority priority, String text) {
        if (category == Category.WELLBEING) {
            return true;
        }
        if (priority == Priority.HIGH || priority == Priority.URGENT) {
            return true;
        }
        return containsAny(text, URGENT_INDICATORS);
    }

    private String buildExplanation(Category category, Department suggested, Priority priority, boolean humanReviewRequired, String text) {
        List<String> reasons = new ArrayList<>();
        if (category == null) {
            reasons.add("No category selected; routed using default support guidance.");
        } else {
            reasons.add("Category '" + category.name() + "' mapped to department routing rule.");
        }
        if (suggested != null) {
            reasons.add("Suggested department: " + suggested.getName() + ".");
        } else {
            reasons.add("No active matching department found; manual staff routing required.");
        }
        if (priority == Priority.URGENT) {
            reasons.add("Priority set to URGENT based on urgent screening keywords (preliminary, not a clinical/emergency assessment).");
        } else if (priority == Priority.HIGH) {
            reasons.add("Priority set to HIGH based on time-sensitive keywords.");
        } else {
            reasons.add("Priority set to MEDIUM by default (no urgent/high indicators detected).");
        }
        if (humanReviewRequired) {
            reasons.add("Human review required before action.");
        } else {
            reasons.add("Human review may still be applied by staff.");
        }
        return String.join(" ", reasons);
    }

    String mapCategoryToDepartmentName(Category category) {
        if (category == null) return "General Student Services";
        switch (category) {
            case ACADEMIC: return "Academic Support";
            case FINANCIAL: return "Financial Aid";
            case WELLBEING: return "Counselling and Wellbeing";
            case ACCESSIBILITY: return "Accessibility Services";
            case ACCOMMODATION: return "Accommodation Support";
            case OTHER:
            default: return "General Student Services";
        }
    }

    private boolean containsAny(String text, List<String> indicators) {
        for (String indicator : indicators) {
            if (text.contains(indicator)) {
                return true;
            }
        }
        return false;
    }

    private static final List<String> URGENT_INDICATORS = List.of(
            "emergency",
            "immediate danger",
            "unsafe right now",
            "self-harm",
            "self harm",
            "suicidal",
            "hurt myself",
            "harm myself"
    );

    private static final List<String> HIGH_INDICATORS = List.of(
            "urgent",
            "deadline today",
            "due today",
            "deadline tomorrow",
            "due tomorrow",
            "overdue",
            "as soon as possible"
    );
}