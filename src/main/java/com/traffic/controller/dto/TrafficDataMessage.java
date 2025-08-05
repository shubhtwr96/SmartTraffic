package com.traffic.controller.dto;

import com.traffic.controller.model.TrafficData;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TrafficDataMessage {
    private Long intersectionId;
    private TrafficData.Direction direction;
    private int vehicleCount;
    private LocalDateTime timestamp;
    
    public static TrafficDataMessage fromTrafficData(TrafficData trafficData) {
        return new TrafficDataMessage(
            trafficData.getIntersection().getId(),
            trafficData.getDirection(),
            trafficData.getVehicleCount(),
            trafficData.getTimestamp()
        );
    }
}
