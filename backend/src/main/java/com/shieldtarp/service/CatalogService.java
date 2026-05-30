package com.shieldtarp.service;

import com.shieldtarp.dto.ColorDto;
import com.shieldtarp.dto.GsmOptionDto;
import com.shieldtarp.repository.ColorRepository;
import com.shieldtarp.repository.GsmOptionRepository;
import com.shieldtarp.repository.PricingRepository;
import java.math.BigDecimal;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class CatalogService {
    private final GsmOptionRepository gsmRepository;
    private final ColorRepository colorRepository;
    private final PricingRepository pricingRepository;

    public CatalogService(GsmOptionRepository gsmRepository, ColorRepository colorRepository, PricingRepository pricingRepository) {
        this.gsmRepository = gsmRepository;
        this.colorRepository = colorRepository;
        this.pricingRepository = pricingRepository;
    }

    public List<GsmOptionDto> listGsmOptions() {
        return gsmRepository.findAll().stream()
                .filter(gsm -> gsm.isActive())
                .map(gsm -> new GsmOptionDto(gsm.getId(), gsm.getValue(), gsm.getLabel(), pricingRepository.findFirstByGsmOptionAndActiveTrue(gsm).map(price -> price.getPricePerSqFt()).orElse(BigDecimal.ZERO)))
                .toList();
    }

    public List<ColorDto> listColors() {
        return colorRepository.findAll().stream()
                .filter(color -> color.isActive())
                .map(color -> new ColorDto(color.getId(), color.getName(), color.getHexCode()))
                .toList();
    }
}

