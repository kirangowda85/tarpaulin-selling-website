package com.shieldtarp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record InquiryRequest(
        @NotBlank String productName,
        @NotNull Integer gsm,
        @NotBlank String color,
        @NotNull BigDecimal length,
        @NotNull BigDecimal width,
        @Min(1) Integer quantity,
        @NotNull BigDecimal calculatedPrice,
        String customerName,
        String customerPhone
) {}

