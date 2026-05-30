package com.shieldtarp.service;

import com.shieldtarp.dto.PriceQuoteRequest;
import com.shieldtarp.dto.PriceQuoteResponse;
import com.shieldtarp.entity.GsmOption;
import com.shieldtarp.repository.GsmOptionRepository;
import com.shieldtarp.repository.PricingRepository;
import java.math.BigDecimal;
import java.math.RoundingMode;
import org.springframework.stereotype.Service;

@Service
public class PricingService {
    private final GsmOptionRepository gsmRepository;
    private final PricingRepository pricingRepository;

    public PricingService(GsmOptionRepository gsmRepository, PricingRepository pricingRepository) {
        this.gsmRepository = gsmRepository;
        this.pricingRepository = pricingRepository;
    }

    public PriceQuoteResponse quote(PriceQuoteRequest request) {
        GsmOption gsm = gsmRepository.findByValue(request.gsm()).orElseThrow();
        BigDecimal pricePerSqFt = pricingRepository.findFirstByGsmOptionAndActiveTrue(gsm).orElseThrow().getPricePerSqFt();
        BigDecimal area = request.length().multiply(request.width()).setScale(2, RoundingMode.HALF_UP);
        BigDecimal total = area.multiply(pricePerSqFt).multiply(BigDecimal.valueOf(request.quantity())).setScale(0, RoundingMode.HALF_UP);
        return new PriceQuoteResponse(area, pricePerSqFt, total);
    }
}

