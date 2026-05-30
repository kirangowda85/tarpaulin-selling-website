package com.shieldtarp.repository;

import com.shieldtarp.entity.ColorOption;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ColorRepository extends JpaRepository<ColorOption, Long> {}

