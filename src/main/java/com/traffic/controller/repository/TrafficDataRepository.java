package com.traffic.controller.repository;

import com.traffic.controller.model.Intersection;
import com.traffic.controller.model.TrafficData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface TrafficDataRepository extends JpaRepository<TrafficData, Long> {
    List<TrafficData> findByIntersectionOrderByTimestampDesc(Intersection intersection);
    
    @Query("SELECT t FROM TrafficData t WHERE t.intersection = :intersection " +
           "AND t.timestamp >= :startTime AND t.timestamp <= :endTime " +
           "ORDER BY t.timestamp DESC")
    List<TrafficData> findByIntersectionAndTimestampBetween(
            @Param("intersection") Intersection intersection,
            @Param("startTime") LocalDateTime startTime,
            @Param("endTime") LocalDateTime endTime);
            
    @Query("SELECT t FROM TrafficData t WHERE t.intersection = :intersection " +
           "AND t.timestamp >= :timestamp " +
           "ORDER BY t.timestamp DESC")
    List<TrafficData> findByIntersectionAndTimestampAfter(
            @Param("intersection") Intersection intersection,
            @Param("timestamp") LocalDateTime timestamp);
}
