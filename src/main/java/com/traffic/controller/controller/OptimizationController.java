package com.traffic.controller.controller;

import com.traffic.controller.model.SignalTiming;
import com.traffic.controller.service.OptimizationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/optimize")
public class OptimizationController {

    private final OptimizationService optimizationService;

    @Autowired
    public OptimizationController(OptimizationService optimizationService) {
        this.optimizationService = optimizationService;
    }

    @PostMapping
    public ResponseEntity<List<SignalTiming>> optimizeAllSignals() {
        List<SignalTiming> updatedTimings = optimizationService.optimizeSignalTimings(null);
        return ResponseEntity.ok(updatedTimings);
    }

    @PostMapping("/intersection/{intersectionId}")
    public ResponseEntity<List<SignalTiming>> optimizeIntersectionSignals(
            @PathVariable Long intersectionId) {
        List<SignalTiming> updatedTimings = optimizationService.optimizeSignalTimings(intersectionId);
        
        if (updatedTimings.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        return ResponseEntity.ok(updatedTimings);
    }
}
