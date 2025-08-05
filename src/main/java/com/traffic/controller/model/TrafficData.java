package com.traffic.controller.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "traffic_data")
public class TrafficData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "intersection_id", nullable = false)
    private Intersection intersection;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Direction direction;
    
    @Column(name = "vehicle_count", nullable = false)
    private int vehicleCount;
    
    @Column(nullable = false)
    private LocalDateTime timestamp;
    
    public TrafficData() {
        this.timestamp = LocalDateTime.now();
    }
    
    public TrafficData(Intersection intersection, Direction direction, int vehicleCount) {
        this.intersection = intersection;
        this.direction = direction;
        this.vehicleCount = vehicleCount;
        this.timestamp = LocalDateTime.now();
    }
    
    public enum Direction {
        NORTH, SOUTH, EAST, WEST
    }
}
