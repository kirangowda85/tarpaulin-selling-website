package com.shieldtarp.config;

import com.shieldtarp.entity.Admin;
import com.shieldtarp.entity.ColorOption;
import com.shieldtarp.entity.GsmOption;
import com.shieldtarp.entity.Pricing;
import com.shieldtarp.entity.Product;
import com.shieldtarp.entity.ProductImage;
import com.shieldtarp.repository.AdminRepository;
import com.shieldtarp.repository.ColorRepository;
import com.shieldtarp.repository.GsmOptionRepository;
import com.shieldtarp.repository.PricingRepository;
import com.shieldtarp.repository.ProductRepository;
import com.shieldtarp.service.AdminService;
import jakarta.transaction.Transactional;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {
    private final AdminRepository adminRepository;
    private final ProductRepository productRepository;
    private final GsmOptionRepository gsmRepository;
    private final ColorRepository colorRepository;
    private final PricingRepository pricingRepository;

    public DatabaseSeeder(
            AdminRepository adminRepository,
            ProductRepository productRepository,
            GsmOptionRepository gsmRepository,
            ColorRepository colorRepository,
            PricingRepository pricingRepository) {
        this.adminRepository = adminRepository;
        this.productRepository = productRepository;
        this.gsmRepository = gsmRepository;
        this.colorRepository = colorRepository;
        this.pricingRepository = pricingRepository;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedAdmin();
        seedGsmOptions();
        seedColors();
        seedPricing();
        seedProducts();
    }

    private void seedAdmin() {
        Admin admin = adminRepository.findByEmail("admin@shieldtarp.com").orElseGet(Admin::new);
        if (admin.getName() == null) {
            admin.setName("Store Admin");
        }
        admin.setEmail("admin@shieldtarp.com");
        admin.setPasswordHash(AdminService.hashPassword("admin123"));
        adminRepository.save(admin);
    }

    private void seedGsmOptions() {
        if (gsmRepository.count() > 0) {
            return;
        }

        gsmRepository.saveAll(List.of(
                gsm(90, "90 GSM Light Duty"),
                gsm(120, "120 GSM Utility"),
                gsm(150, "150 GSM Standard"),
                gsm(200, "200 GSM Heavy Duty"),
                gsm(250, "250 GSM Industrial")
        ));
    }

    private void seedColors() {
        if (colorRepository.count() > 0) {
            return;
        }

        colorRepository.saveAll(List.of(
                color("Royal Blue", "#155EEF"),
                color("Forest Green", "#15803D"),
                color("Signal Yellow", "#FACC15"),
                color("Graphite Black", "#18181B"),
                color("Silver Grey", "#A1A1AA")
        ));
    }

    private void seedPricing() {
        if (pricingRepository.count() > 0) {
            return;
        }

        Map<Integer, BigDecimal> prices = Map.of(
                90, new BigDecimal("7.50"),
                120, new BigDecimal("9.00"),
                150, new BigDecimal("11.00"),
                200, new BigDecimal("14.00"),
                250, new BigDecimal("18.00")
        );

        pricingRepository.saveAll(gsmRepository.findAll().stream()
                .map(gsm -> pricing(gsm, prices.getOrDefault(gsm.getValue(), BigDecimal.ZERO)))
                .toList());
    }

    private void seedProducts() {
        if (productRepository.count() > 0) {
            return;
        }

        Map<Integer, GsmOption> gsmByValue = gsmRepository.findAll().stream()
                .collect(Collectors.toMap(GsmOption::getValue, Function.identity()));
        Map<String, ColorOption> colorByName = colorRepository.findAll().stream()
                .collect(Collectors.toMap(ColorOption::getName, Function.identity()));

        productRepository.saveAll(List.of(
                product(
                        "HDPE Waterproof Tarpaulin",
                        "Waterproof Covers",
                        "Heat-sealed industrial HDPE tarpaulin for trucks, storage yards, and monsoon protection.",
                        "899.00",
                        true,
                        List.of("https://images.unsplash.com/photo-1605217613423-0a61bd0b8f85?auto=format&fit=crop&w=1200&q=80",
                                "https://images.unsplash.com/photo-1530982011887-3cc11cc85693?auto=format&fit=crop&w=1200&q=80"),
                        List.of("Royal Blue", "Forest Green", "Silver Grey"),
                        List.of(120, 150, 200, 250),
                        List.of("9 x 12 ft", "12 x 18 ft", "15 x 21 ft", "18 x 24 ft"),
                        List.of("HDPE woven fabric", "UV stabilized", "Heat-sealed edges", "Aluminium eyelets"),
                        colorByName,
                        gsmByValue
                ),
                product(
                        "Truck Body Tarpaulin",
                        "Transport Covers",
                        "Reinforced truck cover with rope-ready seams and weather-resistant coating.",
                        "1499.00",
                        true,
                        List.of("https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
                                "https://images.unsplash.com/photo-1592838064575-70ed626d3a0e?auto=format&fit=crop&w=1200&q=80"),
                        List.of("Royal Blue", "Graphite Black", "Signal Yellow"),
                        List.of(150, 200, 250),
                        List.of("16 x 20 ft", "18 x 24 ft", "20 x 30 ft"),
                        List.of("Double stitched border", "High tear resistance", "Rust-proof eyelets", "Transport grade finish"),
                        colorByName,
                        gsmByValue
                ),
                product(
                        "Agriculture Pond Liner Sheet",
                        "Agriculture",
                        "Durable agricultural covering for crop protection, temporary pond lining, and farm storage.",
                        "1199.00",
                        false,
                        List.of("https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
                                "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=80"),
                        List.of("Forest Green", "Silver Grey", "Royal Blue"),
                        List.of(120, 150, 200),
                        List.of("12 x 15 ft", "18 x 24 ft", "24 x 30 ft"),
                        List.of("Water-resistant coating", "Flexible folding", "Farm-grade polymer", "Easy wash surface"),
                        colorByName,
                        gsmByValue
                ),
                product(
                        "Construction Site Cover",
                        "Construction",
                        "Tough site cover for cement bags, steel, machinery, scaffolding, and open material storage.",
                        "1699.00",
                        false,
                        List.of("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
                                "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"),
                        List.of("Graphite Black", "Signal Yellow", "Royal Blue"),
                        List.of(150, 200, 250),
                        List.of("15 x 18 ft", "18 x 30 ft", "24 x 36 ft"),
                        List.of("Abrasion resistant", "Industrial weave", "Corner reinforcement", "All-weather usage"),
                        colorByName,
                        gsmByValue
                )
        ));
    }

    private GsmOption gsm(Integer value, String label) {
        GsmOption gsm = new GsmOption();
        gsm.setValue(value);
        gsm.setLabel(label);
        return gsm;
    }

    private ColorOption color(String name, String hexCode) {
        ColorOption color = new ColorOption();
        color.setName(name);
        color.setHexCode(hexCode);
        return color;
    }

    private Pricing pricing(GsmOption gsm, BigDecimal pricePerSqFt) {
        Pricing pricing = new Pricing();
        pricing.setGsmOption(gsm);
        pricing.setPricePerSqFt(pricePerSqFt);
        return pricing;
    }

    private Product product(
            String name,
            String category,
            String description,
            String basePrice,
            boolean popular,
            List<String> images,
            List<String> colors,
            List<Integer> gsmOptions,
            List<String> sizes,
            List<String> specs,
            Map<String, ColorOption> colorByName,
            Map<Integer, GsmOption> gsmByValue) {
        Product product = new Product();
        product.setName(name);
        product.setCategory(category);
        product.setDescription(description);
        product.setBasePrice(new BigDecimal(basePrice));
        product.setPopular(popular);
        product.setSizes(sizes);
        product.setSpecs(specs);
        product.setColors(colors.stream().map(colorByName::get).toList());
        product.setGsmOptions(gsmOptions.stream().map(gsmByValue::get).toList());

        for (int index = 0; index < images.size(); index++) {
            ProductImage image = new ProductImage();
            image.setImageUrl(images.get(index));
            image.setAltText(name);
            image.setSortOrder(index);
            image.setProduct(product);
            product.getImages().add(image);
        }

        return product;
    }
}
