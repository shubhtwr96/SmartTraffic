package com.traffic.controller.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
public class Intersection {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    private String location;
    
    @Column(name = "north_green_time", nullable = false, columnDefinition = "integer default 30")
    private int northGreenTime = 30; // in seconds
    
    @Column(name = "south_green_time", nullable = false, columnDefinition = "integer default 30")
    private int southGreenTime = 30;
    
    @Column(name = "east_green_time", nullable = false, columnDefinition = "integer default 30")
    private int eastGreenTime = 30;
    
    @Column(name = "west_green_time", nullable = false, columnDefinition = "integer default 30")
    private int westGreenTime = 30;
    
    @Column(name = "yellow_duration", nullable = false, columnDefinition = "integer default 3")
    private int yellowDuration = 3; // in seconds
    
    @Column(name = "all_red_duration", nullable = false, columnDefinition = "integer default 2")
    private int allRedDuration = 2; // in seconds
    
    public Intersection() {}
    
    public Intersection(String name, String location) {
        this.name = name;
        this.location = location;
    }
}
