package com.traffic.controller.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "signal_timing")
public class SignalTiming {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "intersection_id", nullable = false)
    private Intersection intersection;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Direction direction;
    
    @Column(name = "green_duration", nullable = false)
    private int greenDuration; // in seconds
    
    @Column(name = "yellow_duration", nullable = false)
    private int yellowDuration; // in seconds
    
    @Column(name = "red_duration", nullable = false)
    private int redDuration; // in seconds
    
    @Column(name = "is_active", nullable = false)
    private boolean isActive = true;
    
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    
    public enum Direction {
        NORTH, SOUTH, EAST, WEST, ALL
    }
}
