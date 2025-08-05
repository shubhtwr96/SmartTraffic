package com.traffic.controller.controller;

import com.traffic.controller.dto.SignalTimingDTO;
import com.traffic.controller.model.Intersection;
import com.traffic.controller.model.SignalTiming;
import com.traffic.controller.repository.IntersectionRepository;
import com.traffic.controller.repository.SignalTimingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/signal-timings")
public class SignalTimingController {

    @Autowired
    private SignalTimingRepository signalTimingRepository;
    
    @Autowired
    private IntersectionRepository intersectionRepository;

    @PostMapping
    public ResponseEntity<SignalTimingDTO> createSignalTiming(@RequestBody SignalTimingDTO signalTimingDTO) {
        Intersection intersection = intersectionRepository.findById(signalTimingDTO.getIntersectionId())
                .orElseThrow(() -> new RuntimeException("Intersection not found"));
        
        // Deactivate any existing active timing for this direction
        signalTimingRepository.findByIntersectionAndDirection(intersection, signalTimingDTO.getDirection())
                .stream()
                .filter(SignalTiming::isActive)
                .forEach(timing -> {
                    timing.setActive(false);
                    signalTimingRepository.save(timing);
                });
        
        SignalTiming signalTiming = new SignalTiming();
        signalTiming.setIntersection(intersection);
        signalTiming.setDirection(signalTimingDTO.getDirection());
        signalTiming.setGreenDuration(signalTimingDTO.getGreenDuration());
        signalTiming.setYellowDuration(signalTimingDTO.getYellowDuration());
        signalTiming.setRedDuration(signalTimingDTO.getRedDuration());
        signalTiming.setActive(true);
        
        SignalTiming savedTiming = signalTimingRepository.save(signalTiming);
        return ResponseEntity.ok(convertToDTO(savedTiming));
    }

    @GetMapping("/intersection/{intersectionId}")
    public List<SignalTimingDTO> getSignalTimingsForIntersection(@PathVariable Long intersectionId) {
        Intersection intersection = intersectionRepository.findById(intersectionId)
                .orElseThrow(() -> new RuntimeException("Intersection not found"));
        
        return signalTimingRepository.findByIntersection(intersection).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @GetMapping("/intersection/{intersectionId}/active")
    public List<SignalTimingDTO> getActiveSignalTimingsForIntersection(@PathVariable Long intersectionId) {
        Intersection intersection = intersectionRepository.findById(intersectionId)
                .orElseThrow(() -> new RuntimeException("Intersection not found"));
        
        return signalTimingRepository.findActiveByIntersection(intersection).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<SignalTimingDTO> getSignalTiming(@PathVariable Long id) {
        return signalTimingRepository.findById(id)
                .map(this::convertToDTO)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<SignalTimingDTO> updateSignalTiming(
            @PathVariable Long id, @RequestBody SignalTimingDTO signalTimingDTO) {
        
        return signalTimingRepository.findById(id)
                .map(existingTiming -> {
                    // If direction is being changed, deactivate old timing and create new one
                    if (signalTimingDTO.getDirection() != null && 
                        !existingTiming.getDirection().equals(signalTimingDTO.getDirection())) {
                        
                        existingTiming.setActive(false);
                        signalTimingRepository.save(existingTiming);
                        
                        SignalTiming newTiming = new SignalTiming();
                        newTiming.setIntersection(existingTiming.getIntersection());
                        newTiming.setDirection(signalTimingDTO.getDirection());
                        newTiming.setGreenDuration(signalTimingDTO.getGreenDuration());
                        newTiming.setYellowDuration(signalTimingDTO.getYellowDuration());
                        newTiming.setRedDuration(signalTimingDTO.getRedDuration());
                        newTiming.setActive(true);
                        
                        SignalTiming savedTiming = signalTimingRepository.save(newTiming);
                        return ResponseEntity.ok(convertToDTO(savedTiming));
                    }
                    
                    // Otherwise, update existing timing
                    if (signalTimingDTO.getGreenDuration() > 0) {
                        existingTiming.setGreenDuration(signalTimingDTO.getGreenDuration());
                    }
                    if (signalTimingDTO.getYellowDuration() > 0) {
                        existingTiming.setYellowDuration(signalTimingDTO.getYellowDuration());
                    }
                    if (signalTimingDTO.getRedDuration() > 0) {
                        existingTiming.setRedDuration(signalTimingDTO.getRedDuration());
                    }
                    if (signalTimingDTO.isActive() != existingTiming.isActive()) {
                        existingTiming.setActive(signalTimingDTO.isActive());
                    }
                    
                    SignalTiming updatedTiming = signalTimingRepository.save(existingTiming);
                    return ResponseEntity.ok(convertToDTO(updatedTiming));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSignalTiming(@PathVariable Long id) {
        return signalTimingRepository.findById(id)
                .map(timing -> {
                    signalTimingRepository.delete(timing);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    private SignalTimingDTO convertToDTO(SignalTiming signalTiming) {
        SignalTimingDTO dto = new SignalTimingDTO();
        dto.setId(signalTiming.getId());
        dto.setIntersectionId(signalTiming.getIntersection().getId());
        dto.setDirection(signalTiming.getDirection());
        dto.setGreenDuration(signalTiming.getGreenDuration());
        dto.setYellowDuration(signalTiming.getYellowDuration());
        dto.setRedDuration(signalTiming.getRedDuration());
        dto.setActive(signalTiming.isActive());
        dto.setCreatedAt(signalTiming.getCreatedAt());
        dto.setUpdatedAt(signalTiming.getUpdatedAt());
        return dto;
    }
}
