package com.traffic.controller.dto;

import com.traffic.controller.model.TrafficData.Direction;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class TrafficDataDTO {
    private Long id;
    private Long intersectionId;
    private Direction direction;
    private int vehicleCount;
    private LocalDateTime timestamp;
}
