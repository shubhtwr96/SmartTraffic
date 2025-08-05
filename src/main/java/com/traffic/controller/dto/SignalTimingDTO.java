package com.traffic.controller.dto;

import com.traffic.controller.model.SignalTiming.Direction;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class SignalTimingDTO {
    private Long id;
    private Long intersectionId;
    private Direction direction;
    private int greenDuration;
    private int yellowDuration;
    private int redDuration;
    private boolean active;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Explicit getter for active to ensure proper JSON serialization
    public boolean isActive() {
        return active;
    }
    
    // Explicit setter for active
    public void setActive(boolean active) {
        this.active = active;
    }
    
    // For compatibility with some frameworks that might look for getIsActive
    public boolean getIsActive() {
        return active;
    }
    
    // For compatibility with some frameworks that might look for setIsActive
    public void setIsActive(boolean active) {
        this.active = active;
    }
}
