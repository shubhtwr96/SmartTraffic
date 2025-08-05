package com.traffic.controller.config;

import org.apache.kafka.clients.admin.NewTopic;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class KafkaConfig {
    
    @Value("${traffic.topic.name}")
    private String topicName;
    
    @Value("${traffic.topic.partitions}")
    private Integer partitions;
    
    @Value("${traffic.topic.replication-factor}")
    private Short replicationFactor;
    
    @Bean
    public NewTopic trafficDataTopic() {
        return TopicBuilder.name(topicName)
                .partitions(partitions)
                .replicas(replicationFactor)
                .build();
    }
}
