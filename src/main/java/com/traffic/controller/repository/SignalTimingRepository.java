package com.traffic.controller.repository;

import com.traffic.controller.model.Intersection;
import com.traffic.controller.model.SignalTiming;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface SignalTimingRepository extends JpaRepository<SignalTiming, Long> {
    List<SignalTiming> findByIntersection(Intersection intersection);
    
    @Query("SELECT s FROM SignalTiming s WHERE s.intersection = :intersection AND s.direction = :direction")
    List<SignalTiming> findByIntersectionAndDirection(
            @Param("intersection") Intersection intersection,
            @Param("direction") SignalTiming.Direction direction);
    
    @Query("SELECT s FROM SignalTiming s WHERE s.intersection = :intersection AND s.direction = :direction AND s.isActive = true")
    Optional<SignalTiming> findActiveByIntersectionAndDirection(
            @Param("intersection") Intersection intersection,
            @Param("direction") SignalTiming.Direction direction);
            
    @Query("SELECT s FROM SignalTiming s WHERE s.intersection = :intersection AND s.isActive = true AND s.direction != 'ALL'")
    List<SignalTiming> findActiveByIntersection(@Param("intersection") Intersection intersection);
}
