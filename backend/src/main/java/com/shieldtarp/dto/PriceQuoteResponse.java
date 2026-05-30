package com.shieldtarp.dto;

import java.math.BigDecimal;

public record PriceQuoteResponse(BigDecimal areaSqFt, BigDecimal pricePerSqFt, BigDecimal totalPrice) {}

