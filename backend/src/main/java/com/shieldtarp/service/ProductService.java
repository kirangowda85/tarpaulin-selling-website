package com.shieldtarp.service;

import com.shieldtarp.dto.ProductDto;
import com.shieldtarp.entity.ColorOption;
import com.shieldtarp.entity.GsmOption;
import com.shieldtarp.entity.Product;
import com.shieldtarp.entity.ProductImage;
import com.shieldtarp.repository.ColorRepository;
import com.shieldtarp.repository.GsmOptionRepository;
import com.shieldtarp.repository.ProductRepository;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProductService {
    private final ProductRepository productRepository;
    private final GsmOptionRepository gsmRepository;
    private final ColorRepository colorRepository;

    public ProductService(ProductRepository productRepository, GsmOptionRepository gsmRepository, ColorRepository colorRepository) {
        this.productRepository = productRepository;
        this.gsmRepository = gsmRepository;
        this.colorRepository = colorRepository;
    }

    public List<ProductDto> listProducts() {
        return productRepository.findAll().stream().filter(Product::isActive).map(this::toDto).toList();
    }

    public ProductDto getProduct(Long id) {
        return productRepository.findById(id).map(this::toDto).orElseThrow();
    }

    @Transactional
    public ProductDto create(ProductDto request) {
        Product product = new Product();
        applyDto(product, request);
        return toDto(productRepository.save(product));
    }

    @Transactional
    public ProductDto update(Long id, ProductDto request) {
        Product product = productRepository.findById(id).orElseThrow();
        product.getImages().clear();
        product.getColors().clear();
        product.getGsmOptions().clear();
        product.getSizes().clear();
        product.getSpecs().clear();
        applyDto(product, request);
        return toDto(productRepository.save(product));
    }

    private void applyDto(Product product, ProductDto request) {
        product.setName(request.name());
        product.setCategory(request.category());
        product.setDescription(request.description());
        product.setBasePrice(request.basePrice());
        product.setPopular(request.popular());
        product.setActive(true);
        product.setSizes(new ArrayList<>(safeList(request.sizes())));
        product.setSpecs(new ArrayList<>(safeList(request.specs())));
        product.setColors(new ArrayList<>(resolveColors(safeList(request.colors()))));
        product.setGsmOptions(new ArrayList<>(resolveGsmOptions(safeList(request.gsmOptions()))));

        List<String> requestImages = safeList(request.images());
        List<String> images = requestImages.isEmpty() ? List.of(request.image()) : requestImages;
        for (int index = 0; index < images.size(); index++) {
            String imageUrl = images.get(index);
            if (imageUrl == null || imageUrl.isBlank()) {
                continue;
            }
            ProductImage image = new ProductImage();
            image.setImageUrl(imageUrl.trim());
            image.setAltText(request.name());
            image.setSortOrder(index);
            image.setProduct(product);
            product.getImages().add(image);
        }
    }

    private List<ColorOption> resolveColors(List<String> colorNames) {
        return colorRepository.findAll().stream()
                .filter(color -> colorNames.contains(color.getName()))
                .toList();
    }

    private List<GsmOption> resolveGsmOptions(List<Integer> values) {
        return gsmRepository.findAll().stream()
                .filter(gsm -> values.contains(gsm.getValue()))
                .toList();
    }

    private <T> List<T> safeList(List<T> items) {
        return items == null ? List.of() : items;
    }

    private ProductDto toDto(Product product) {
        List<String> images = product.getImages().stream()
                .sorted((a, b) -> Integer.compare(a.getSortOrder(), b.getSortOrder()))
                .map(ProductImage::getImageUrl)
                .toList();
        return new ProductDto(
                product.getId(),
                product.getName(),
                product.getCategory(),
                product.getDescription(),
                product.getBasePrice(),
                images.isEmpty() ? "" : images.get(0),
                images,
                product.getColors().stream().map(color -> color.getName()).toList(),
                product.getGsmOptions().stream().map(gsm -> gsm.getValue()).toList(),
                product.getSizes(),
                product.getSpecs(),
                product.isPopular()
        );
    }
}
