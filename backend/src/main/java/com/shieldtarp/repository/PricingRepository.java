package com.shieldtarp.repository;

import com.shieldtarp.entity.GsmOption;
import com.shieldtarp.entity.Pricing;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PricingRepository extends JpaRepository<Pricing, Long> {
    Optional<Pricing> findFirstByGsmOptionAndActiveTrue(GsmOption gsmOption);
}

