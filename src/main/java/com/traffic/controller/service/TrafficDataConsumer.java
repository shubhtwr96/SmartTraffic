package com.traffic.controller.service;

import com.traffic.controller.dto.TrafficDataMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.stereotype.Service;

@Service
public class TrafficDataConsumer {
    private static final Logger logger = LoggerFactory.getLogger(TrafficDataConsumer.class);
    
    @KafkaListener(
        topics = "#{'${traffic.topic.name}'}",
        groupId = "#{'${spring.kafka.consumer.group-id}'}",
        containerFactory = "kafkaListenerContainerFactory"
    )
    public void consume(@Payload TrafficDataMessage message) {
        logger.info("Received traffic data message: {}", message);
        
        // Process the message (e.g., update traffic statistics, trigger optimization)
        // This is where you would add your business logic
    }
}
