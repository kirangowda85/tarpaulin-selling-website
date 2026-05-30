package com.shieldtarp.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "inquiries")
public class Inquiry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String productName;
    private Integer gsm;
    private String color;
    private BigDecimal lengthFt;
    private BigDecimal widthFt;
    private Integer quantity;
    private BigDecimal calculatedPrice;
    private String customerName;
    private String customerPhone;
    private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public Integer getGsm() { return gsm; }
    public void setGsm(Integer gsm) { this.gsm = gsm; }
    public String getColor() { return color; }
    public void setColor(String color) { this.color = color; }
    public BigDecimal getLengthFt() { return lengthFt; }
    public void setLengthFt(BigDecimal lengthFt) { this.lengthFt = lengthFt; }
    public BigDecimal getWidthFt() { return widthFt; }
    public void setWidthFt(BigDecimal widthFt) { this.widthFt = widthFt; }
    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }
    public BigDecimal getCalculatedPrice() { return calculatedPrice; }
    public void setCalculatedPrice(BigDecimal calculatedPrice) { this.calculatedPrice = calculatedPrice; }
    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }
    public String getCustomerPhone() { return customerPhone; }
    public void setCustomerPhone(String customerPhone) { this.customerPhone = customerPhone; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}

