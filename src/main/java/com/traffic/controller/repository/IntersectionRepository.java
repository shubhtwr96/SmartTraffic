package com.traffic.controller.repository;

import com.traffic.controller.model.Intersection;
import org.springframework.data.jpa.repository.JpaRepository;

public interface IntersectionRepository extends JpaRepository<Intersection, Long> {
    // Custom query methods can be added here if needed
}
