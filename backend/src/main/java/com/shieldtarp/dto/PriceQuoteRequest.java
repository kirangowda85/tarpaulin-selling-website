package com.shieldtarp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record PriceQuoteRequest(@NotNull BigDecimal length, @NotNull BigDecimal width, @NotNull Integer gsm, @Min(1) Integer quantity) {}

