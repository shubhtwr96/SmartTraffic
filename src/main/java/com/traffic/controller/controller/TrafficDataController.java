package com.traffic.controller.controller;

import com.traffic.controller.dto.TrafficDataDTO;
import com.traffic.controller.model.Intersection;
import com.traffic.controller.model.TrafficData;
import com.traffic.controller.repository.IntersectionRepository;
import com.traffic.controller.repository.TrafficDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.traffic.controller.service.TrafficDataProducer;

import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/traffic-data")
public class TrafficDataController {

    @Autowired
    private TrafficDataRepository trafficDataRepository;
    
    @Autowired
    private IntersectionRepository intersectionRepository;
    
    @Autowired
    private TrafficDataProducer trafficDataProducer;

    @PostMapping
    public ResponseEntity<TrafficDataDTO> submitTrafficData(@RequestBody TrafficDataDTO trafficDataDTO) {
        Intersection intersection = intersectionRepository.findById(trafficDataDTO.getIntersectionId())
                .orElseThrow(() -> new RuntimeException("Intersection not found"));
        
        TrafficData trafficData = new TrafficData(
            intersection,
            trafficDataDTO.getDirection(),
            trafficDataDTO.getVehicleCount()
        );
        
        TrafficData savedData = trafficDataRepository.save(trafficData);
        
        // Send to Kafka asynchronously
        CompletableFuture.runAsync(() -> 
            trafficDataProducer.sendTrafficData(savedData)
                .exceptionally(ex -> {
                    // Log the error but don't fail the request
                    System.err.println("Failed to send traffic data to Kafka: " + ex.getMessage());
                    return null;
                })
        );
        
        return ResponseEntity.ok(convertToDTO(savedData));
    }

    @GetMapping("/intersection/{intersectionId}")
    public List<TrafficDataDTO> getTrafficDataForIntersection(
            @PathVariable Long intersectionId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startTime,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endTime) {
                
        Intersection intersection = intersectionRepository.findById(intersectionId)
                .orElseThrow(() -> new RuntimeException("Intersection not found"));
        
        List<TrafficData> trafficData;
        if (startTime != null && endTime != null) {
            trafficData = trafficDataRepository.findByIntersectionAndTimestampBetween(
                intersection, startTime, endTime);
        } else {
            trafficData = trafficDataRepository.findByIntersectionOrderByTimestampDesc(intersection);
        }
        
        return trafficData.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<TrafficDataDTO> getTrafficData(@PathVariable Long id) {
        return trafficDataRepository.findById(id)
                .map(this::convertToDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    private TrafficDataDTO convertToDTO(TrafficData trafficData) {
        TrafficDataDTO dto = new TrafficDataDTO();
        dto.setId(trafficData.getId());
        dto.setIntersectionId(trafficData.getIntersection().getId());
        dto.setDirection(trafficData.getDirection());
        dto.setVehicleCount(trafficData.getVehicleCount());
        dto.setTimestamp(trafficData.getTimestamp());
        return dto;
    }
}
