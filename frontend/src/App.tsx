import { Layout } from './components/Layout';
import { Box, Heading, Text, VStack, HStack, SimpleGrid } from '@chakra-ui/react';
import { TrafficLight } from './components/TrafficLight';
import { TrafficStats } from './components/TrafficStats';
import { SignalTimingControl } from './components/SignalTimingControl';
import { TrafficFlowVisualization } from './components/TrafficFlowVisualization';
import { EmergencyControl } from './components/EmergencyControl';
import { PerformanceMetrics } from './components/PerformanceMetrics';
import { useState, useEffect } from 'react';

function App() {
  type TrafficSignalState = 'red' | 'yellow' | 'green';

  const [trafficData, setTrafficData] = useState({
    northSouthFlow: 65,
    eastWestFlow: 35,
    northSouthSignal: 'red' as TrafficSignalState,
    eastWestSignal: 'green' as TrafficSignalState,
    avgWaitTime: 24,
    trafficFlow: 78,
    signalEfficiency: 82,
    vehiclesProcessed: 1245,
    emergencyMode: false
  });


  useEffect(() => {
    const interval = setInterval(() => {
      setTrafficData(prev => ({
        ...prev,
        northSouthFlow: Math.max(10, Math.min(90, prev.northSouthFlow + (Math.random() * 10 - 5))),
        eastWestFlow: Math.max(10, Math.min(90, prev.eastWestFlow + (Math.random() * 10 - 5))),
        avgWaitTime: Math.max(5, Math.min(60, prev.avgWaitTime + (Math.random() * 4 - 2))),
        trafficFlow: Math.max(30, Math.min(95, prev.trafficFlow + (Math.random() * 6 - 3))),
        signalEfficiency: Math.max(60, Math.min(95, prev.signalEfficiency + (Math.random() * 4 - 2))),
        vehiclesProcessed: prev.vehiclesProcessed + Math.floor(Math.random() * 5)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleEmergencyActivated = (type: any, direction: any) => {
    console.log(`Emergency activated: ${type} coming from ${direction}`);

    setTrafficData(prev => ({
      ...prev,
      emergencyMode: true
    }));
  };

  const handleEmergencyDeactivated = () => {
    console.log('Emergency mode deactivated');

    setTrafficData(prev => ({
      ...prev,
      emergencyMode: false
    }));
  };

  return (
    <Layout>
      <Box bg="gray.50" p={{ base: 4, md: 6, lg: 8 }} minH="calc(100vh - 80px)">
        <VStack spacing={6} align="stretch" maxW="1800px" mx="auto">
          {/* Header */}
          <Box>
            <Heading size="xl" color="gray.800" mb={2}>Smart Traffic Control Dashboard</Heading>
            <Text fontSize="lg" color="gray.600">
              {trafficData.emergencyMode 
                ? '🚨 EMERGENCY MODE ACTIVE - Priority traffic routing engaged' 
                : 'Monitoring and controlling traffic flow in real-time'}
            </Text>
          </Box>

          {/* Main Content */}
          <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
            {/* Left Column */}
            <VStack spacing={6} align="stretch">
              {/* Traffic Flow Visualization */}
              <TrafficFlowVisualization
                northSouthFlow={trafficData.northSouthFlow}
                eastWestFlow={trafficData.eastWestFlow}
                northSouthSignal={trafficData.northSouthSignal}
                eastWestSignal={trafficData.eastWestSignal}
              />

              {/* Performance Metrics */}
              <PerformanceMetrics
                avgWaitTime={Math.round(trafficData.avgWaitTime)}
                trafficFlow={trafficData.trafficFlow}
                signalEfficiency={trafficData.signalEfficiency}
                vehiclesProcessed={trafficData.vehiclesProcessed}
                emergencyMode={trafficData.emergencyMode}
              />
            </VStack>

            {/* Right Column */}
            <VStack spacing={6} align="stretch">
              {/* Traffic Light Controls */}
              <Box bg="white" p={6} borderRadius="md" boxShadow="sm">
                <Heading size="md" mb={4} color="gray.700">Traffic Signal Control</Heading>
                <SimpleGrid columns={{ base: 1, md: 2 }} gap={6} width="100%" mb={6}>
                  <VStack align="stretch" gap={4}>
                    <HStack justify="center" mb={2}>
                      <Text fontWeight="medium" fontSize="lg">North-South</Text>
                      <TrafficLight activeColor={trafficData.northSouthSignal} size="sm" />
                    </HStack>
                    <TrafficStats 
                      direction="north" 
                      vehicleCount={Math.round(trafficData.northSouthFlow * 0.8)} 
                      avgWaitTime={Math.round(trafficData.avgWaitTime * (trafficData.northSouthSignal === 'red' ? 1.2 : 0.9))} 
                      currentSignal={trafficData.northSouthSignal} 
                    />
                    <TrafficStats 
                      direction="south" 
                      vehicleCount={Math.round(trafficData.northSouthFlow * 0.7)} 
                      avgWaitTime={Math.round(trafficData.avgWaitTime * (trafficData.northSouthSignal === 'red' ? 1.1 : 0.8))} 
                      currentSignal={trafficData.northSouthSignal} 
                    />
                  </VStack>
                  
                  <VStack align="stretch" gap={4}>
                    <HStack justify="center" mb={2}>
                      <Text fontWeight="medium" fontSize="lg">East-West</Text>
                      <TrafficLight activeColor={trafficData.eastWestSignal} size="sm" />
                    </HStack>
                    <TrafficStats 
                      direction="east" 
                      vehicleCount={Math.round(trafficData.eastWestFlow * 0.8)} 
                      avgWaitTime={Math.round(trafficData.avgWaitTime * (trafficData.eastWestSignal === 'red' ? 1.2 : 0.9))} 
                      currentSignal={trafficData.eastWestSignal} 
                    />
                    <TrafficStats 
                      direction="west" 
                      vehicleCount={Math.round(trafficData.eastWestFlow * 0.7)} 
                      avgWaitTime={Math.round(trafficData.avgWaitTime * (trafficData.eastWestSignal === 'red' ? 1.1 : 0.8))} 
                      currentSignal={trafficData.eastWestSignal} 
                    />
                  </VStack>
                </SimpleGrid>

                <SignalTimingControl 
                  initialTiming={{
                    red: 30,
                    yellow: 3,
                    green: 27
                  }}
                  onTimingChange={(timing) => {
                    console.log('Timing updated:', timing);
                
                  }}
                  onToggleManual={(isManual) => {
                    console.log('Manual mode:', isManual);
                
                  }}
                />
              </Box>

              {/* Emergency Control */}
              <EmergencyControl 
                onEmergencyActivated={handleEmergencyActivated}
                onEmergencyDeactivated={handleEmergencyDeactivated}
              />
            </VStack>
          </SimpleGrid>
        </VStack>
      </Box>
    </Layout>
  )
}

export default App
