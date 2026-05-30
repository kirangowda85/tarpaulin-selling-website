package com.shieldtarp.dto;

import java.math.BigDecimal;
import java.util.List;

public record ProductDto(
        Long id,
        String name,
        String category,
        String description,
        BigDecimal basePrice,
        String image,
        List<String> images,
        List<String> colors,
        List<Integer> gsmOptions,
        List<String> sizes,
        List<String> specs,
        boolean popular
) {}

