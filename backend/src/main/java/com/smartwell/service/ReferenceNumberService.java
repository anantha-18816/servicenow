package com.smartwell.service;

import com.smartwell.repository.SupportRequestRepository;
import java.security.SecureRandom;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import org.springframework.stereotype.Service;

@Service
public class ReferenceNumberService {
    private static final SecureRandom RANDOM = new SecureRandom();
    private static final DateTimeFormatter DATE = DateTimeFormatter.BASIC_ISO_DATE;
    private final SupportRequestRepository requestRepository;

    public ReferenceNumberService(SupportRequestRepository requestRepository) {
        this.requestRepository = requestRepository;
    }

    public String generate() {
        String date = LocalDate.now().format(DATE);
        for (int i = 0; i < 20; i++) {
            int n = RANDOM.nextInt(900000) + 100000;
            String ref = "SWR-" + date + "-" + n;
            if (!requestRepository.existsByReferenceNumber(ref)) {
                return ref;
            }
        }
        throw new IllegalStateException("Unable to generate unique reference number");
    }
}