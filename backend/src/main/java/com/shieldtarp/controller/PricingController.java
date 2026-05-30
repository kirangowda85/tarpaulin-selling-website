package com.shieldtarp.controller;

import com.shieldtarp.dto.PriceQuoteRequest;
import com.shieldtarp.dto.PriceQuoteResponse;
import com.shieldtarp.service.PricingService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pricing")
public class PricingController {
    private final PricingService pricingService;

    public PricingController(PricingService pricingService) {
        this.pricingService = pricingService;
    }

    @PostMapping("/quote")
    public PriceQuoteResponse quote(@Valid @RequestBody PriceQuoteRequest request) {
        return pricingService.quote(request);
    }
}

