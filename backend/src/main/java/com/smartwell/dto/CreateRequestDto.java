package com.smartwell.dto;

import com.smartwell.entity.Category;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class CreateRequestDto {

    @NotBlank(message = "subject is required")
    @Size(max = 160, message = "subject must be at most 160 characters")
    private String subject;

    @NotBlank(message = "description is required")
    @Size(max = 4000, message = "description must be at most 4000 characters")
    private String description;

    private Category category;

    @Size(max = 40, message = "contactPreference must be at most 40 characters")
    private String contactPreference;

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public String getContactPreference() { return contactPreference; }
    public void setContactPreference(String contactPreference) { this.contactPreference = contactPreference; }
}