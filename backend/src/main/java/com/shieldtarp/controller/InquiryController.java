package com.shieldtarp.controller;

import com.shieldtarp.dto.InquiryRequest;
import com.shieldtarp.entity.Inquiry;
import com.shieldtarp.service.InquiryService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inquiries")
public class InquiryController {
    private final InquiryService inquiryService;

    public InquiryController(InquiryService inquiryService) {
        this.inquiryService = inquiryService;
    }

    @PostMapping
    public Inquiry create(@Valid @RequestBody InquiryRequest request) {
        return inquiryService.create(request);
    }

    @GetMapping
    public List<Inquiry> list() {
        return inquiryService.list();
    }
}

