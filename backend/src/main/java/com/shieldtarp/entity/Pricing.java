package com.shieldtarp.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "pricing")
public class Pricing {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(optional = false)
    @JoinColumn(name = "gsm_option_id")
    private GsmOption gsmOption;
    @Column(nullable = false)
    private BigDecimal pricePerSqFt;
    private boolean active = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public GsmOption getGsmOption() { return gsmOption; }
    public void setGsmOption(GsmOption gsmOption) { this.gsmOption = gsmOption; }
    public BigDecimal getPricePerSqFt() { return pricePerSqFt; }
    public void setPricePerSqFt(BigDecimal pricePerSqFt) { this.pricePerSqFt = pricePerSqFt; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}

