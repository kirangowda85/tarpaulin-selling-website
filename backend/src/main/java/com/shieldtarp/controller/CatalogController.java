package com.shieldtarp.controller;

import com.shieldtarp.dto.ColorDto;
import com.shieldtarp.dto.GsmOptionDto;
import com.shieldtarp.service.CatalogService;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CatalogController {
    private final CatalogService catalogService;

    public CatalogController(CatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping("/gsm-options")
    public List<GsmOptionDto> gsmOptions() {
        return catalogService.listGsmOptions();
    }

    @GetMapping("/colors")
    public List<ColorDto> colors() {
        return catalogService.listColors();
    }
}

