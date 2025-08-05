package com.traffic.controller.service;

import com.traffic.controller.dto.TrafficDataMessage;
import com.traffic.controller.model.TrafficData;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.kafka.support.SendResult;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;

@Service
public class TrafficDataProducer {

    private final KafkaTemplate<String, TrafficDataMessage> kafkaTemplate;
    private final String topicName;

    public TrafficDataProducer(
            KafkaTemplate<String, TrafficDataMessage> kafkaTemplate,
            @Value("${traffic.topic.name}") String topicName) {
        this.kafkaTemplate = kafkaTemplate;
        this.topicName = topicName;
    }

    public CompletableFuture<SendResult<String, TrafficDataMessage>> sendTrafficData(TrafficData trafficData) {
        TrafficDataMessage message = TrafficDataMessage.fromTrafficData(trafficData);
        String key = trafficData.getIntersection().getId() + "-" + trafficData.getDirection();
        
        return kafkaTemplate.send(topicName, key, message)
                .whenComplete((result, ex) -> {
                    if (ex == null) {
                        // Message sent successfully
                    } else {
                        // Handle failure
                    }
                });
    }
}
