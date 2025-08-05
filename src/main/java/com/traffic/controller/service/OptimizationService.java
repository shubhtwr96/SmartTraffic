package com.traffic.controller.service;

import com.traffic.controller.model.Intersection;
import com.traffic.controller.model.SignalTiming;
import com.traffic.controller.model.TrafficData;
import com.traffic.controller.model.SignalTiming.Direction;
import com.traffic.controller.repository.IntersectionRepository;
import com.traffic.controller.repository.SignalTimingRepository;
import com.traffic.controller.repository.TrafficDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class OptimizationService {

    @Autowired
    private TrafficDataRepository trafficDataRepository;
    
    @Autowired
    private SignalTimingRepository signalTimingRepository;
    
    @Autowired
    private IntersectionRepository intersectionRepository;
    
    // Minimum and maximum green light durations in seconds
    private static final int MIN_GREEN_DURATION = 10;
    private static final int MAX_GREEN_DURATION = 120;
    private static final int YELLOW_DURATION = 3; // Standard yellow light duration
    
    /**
     * Optimize signal timings for all intersections or a specific intersection
     * @param intersectionId Optional intersection ID to optimize a specific intersection
     * @return List of updated signal timings
     */
    @Transactional
    public List<SignalTiming> optimizeSignalTimings(Long intersectionId) {
        List<Intersection> intersections;
        
        if (intersectionId != null) {
            // Optimize specific intersection
            intersections = intersectionRepository.findById(intersectionId)
                    .map(Collections::singletonList)
                    .orElse(Collections.emptyList());
        } else {
            // Optimize all intersections
            intersections = intersectionRepository.findAll();
        }
        
        List<SignalTiming> updatedTimings = new ArrayList<>();
        
        for (Intersection intersection : intersections) {
            // Deactivate current active timings
            deactivateCurrentTimings(intersection);
            
            // Get traffic data from last hour
            LocalDateTime oneHourAgo = LocalDateTime.now().minus(1, ChronoUnit.HOURS);
            List<TrafficData> recentTraffic = trafficDataRepository
                    .findByIntersectionAndTimestampAfter(intersection, oneHourAgo);
            
            // Calculate optimal timings based on traffic
            Map<Direction, Integer> trafficCounts = calculateTrafficCounts(recentTraffic);
            Map<Direction, Integer> optimalTimings = calculateOptimalTimings(trafficCounts);
            
            // Create and save new signal timings
            updatedTimings.addAll(createNewTimings(intersection, optimalTimings));
        }
        
        return signalTimingRepository.saveAll(updatedTimings);
    }
    
    private void deactivateCurrentTimings(Intersection intersection) {
        List<SignalTiming> activeTimings = signalTimingRepository
                .findActiveByIntersection(intersection);
                
        activeTimings.forEach(timing -> timing.setActive(false));
        signalTimingRepository.saveAll(activeTimings);
    }
    
    private Map<Direction, Integer> calculateTrafficCounts(List<TrafficData> trafficData) {
        // Group traffic data by direction and sum vehicle counts
        Map<Direction, Integer> counts = new EnumMap<>(Direction.class);
        
        // Initialize all directions with 0
        for (Direction dir : Direction.values()) {
            if (dir != Direction.ALL) {
                counts.put(dir, 0);
            }
        }
        
        // Sum up traffic data
        for (TrafficData data : trafficData) {
            Direction dir = Direction.valueOf(data.getDirection().name());
            counts.put(dir, counts.getOrDefault(dir, 0) + data.getVehicleCount());
        }
        
        return counts;
    }
    
    private Map<Direction, Integer> calculateOptimalTimings(Map<Direction, Integer> trafficCounts) {
        // Ensure all directions are present in the map
        for (Direction direction : Direction.values()) {
            trafficCounts.putIfAbsent(direction, 0);
        }
        
        // Calculate total traffic
        int totalTraffic = trafficCounts.values().stream().mapToInt(Integer::intValue).sum();
        
        // If no traffic, return default timings
        if (totalTraffic == 0) {
            return createDefaultTimings();
        }
        
        // Calculate green durations based on traffic proportion
        Map<Direction, Integer> timings = new EnumMap<>(Direction.class);
        
        for (Map.Entry<Direction, Integer> entry : trafficCounts.entrySet()) {
            Direction direction = entry.getKey();
            int count = entry.getValue();
            
            // Calculate green duration proportionally to traffic
            double proportion = (double) count / totalTraffic;
            int greenDuration = (int) Math.round(proportion * (MAX_GREEN_DURATION - MIN_GREEN_DURATION) + MIN_GREEN_DURATION);
            
            // Ensure duration is within bounds
            greenDuration = Math.min(MAX_GREEN_DURATION, Math.max(MIN_GREEN_DURATION, greenDuration));
            
            timings.put(direction, greenDuration);
        }
        
        return timings;
    }
    
    private Map<Direction, Integer> createDefaultTimings() {
        // Default equal timings for all directions
        Map<Direction, Integer> timings = new EnumMap<>(Direction.class);
        int defaultDuration = 30; // seconds
        
        for (Direction direction : Direction.values()) {
            timings.put(direction, defaultDuration);
        }
        
        return timings;
    }
    
    private List<SignalTiming> createNewTimings(Intersection intersection, Map<Direction, Integer> timings) {
        List<SignalTiming> signalTimings = new ArrayList<>();
        
        for (Map.Entry<Direction, Integer> entry : timings.entrySet()) {
            Direction direction = entry.getKey();
            int greenDuration = entry.getValue();
            
            SignalTiming timing = new SignalTiming();
            timing.setIntersection(intersection);
            timing.setDirection(direction);
            timing.setGreenDuration(greenDuration);
            timing.setYellowDuration(YELLOW_DURATION);
            timing.setRedDuration(calculateRedDuration(timings, direction));
            timing.setActive(true);
            timing.setCreatedAt(LocalDateTime.now());
            timing.setUpdatedAt(LocalDateTime.now());
            
            signalTimings.add(timing);
        }
        
        return signalTimings;
    }
    
    private int calculateRedDuration(Map<Direction, Integer> timings, Direction currentDirection) {
        // Red duration is the sum of green + yellow durations of all other directions
        return timings.entrySet().stream()
                .filter(entry -> entry.getKey() != currentDirection)
                .mapToInt(entry -> entry.getValue() + YELLOW_DURATION)
                .sum();
    }
}
