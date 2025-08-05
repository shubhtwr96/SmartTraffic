package com.traffic.controller.controller;

import com.traffic.controller.model.Intersection;
import com.traffic.controller.repository.IntersectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/intersections")
public class IntersectionController {

    @Autowired
    private IntersectionRepository intersectionRepository;

    @GetMapping
    public List<Intersection> getAllIntersections() {
        return intersectionRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Intersection> getIntersectionById(@PathVariable Long id) {
        return intersectionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Intersection createIntersection(@RequestBody Intersection intersection) {
        return intersectionRepository.save(intersection);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Intersection> updateIntersection(
            @PathVariable Long id, @RequestBody Intersection intersectionDetails) {
        return intersectionRepository.findById(id)
                .map(intersection -> {
                    intersection.setName(intersectionDetails.getName());
                    intersection.setLocation(intersectionDetails.getLocation());
                    // Update timing configurations
                    intersection.setNorthGreenTime(intersectionDetails.getNorthGreenTime());
                    intersection.setSouthGreenTime(intersectionDetails.getSouthGreenTime());
                    intersection.setEastGreenTime(intersectionDetails.getEastGreenTime());
                    intersection.setWestGreenTime(intersectionDetails.getWestGreenTime());
                    intersection.setYellowDuration(intersectionDetails.getYellowDuration());
                    intersection.setAllRedDuration(intersectionDetails.getAllRedDuration());
                    return ResponseEntity.ok(intersectionRepository.save(intersection));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIntersection(@PathVariable Long id) {
        return intersectionRepository.findById(id)
                .map(intersection -> {
                    intersectionRepository.delete(intersection);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
