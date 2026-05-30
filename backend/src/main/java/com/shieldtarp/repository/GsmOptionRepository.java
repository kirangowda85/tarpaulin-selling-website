package com.shieldtarp.repository;

import com.shieldtarp.entity.GsmOption;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GsmOptionRepository extends JpaRepository<GsmOption, Long> {
    Optional<GsmOption> findByValue(Integer value);
}

