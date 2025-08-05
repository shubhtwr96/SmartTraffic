import { Box, Text, VStack, HStack } from '@chakra-ui/react';

interface TrafficStatsProps {
  direction: 'north' | 'south' | 'east' | 'west';
  vehicleCount: number;
  avgWaitTime: number;
  currentSignal: 'red' | 'yellow' | 'green';
  maxVehicles?: number;
}

export const TrafficStats = ({
  direction,
  vehicleCount = 0,
  avgWaitTime = 0,
  currentSignal,
  maxVehicles = 50,
}: TrafficStatsProps) => {
  const directionLabels = {
    north: 'North',
    south: 'South',
    east: 'East',
    west: 'West',
  };

  const signalColors = {
    red: 'red.500',
    yellow: 'yellow.500',
    green: 'green.500',
  };

  const getDirectionIcon = (dir: string) => {
    switch (dir) {
      case 'north':
        return '↑';
      case 'south':
        return '↓';
      case 'east':
        return '→';
      case 'west':
        return '←';
      default:
        return '';
    }
  };

  return (
    <Box 
      borderWidth="1px" 
      borderRadius="lg" 
      p={4} 
      width="100%"
      bg="white"
      boxShadow="sm"
    >
      <HStack justify="space-between" mb={4}>
        <HStack>
          <Text fontSize="xl">{getDirectionIcon(direction)}</Text>
          <Text fontWeight="bold" fontSize="lg">
            {directionLabels[direction]}
          </Text>
        </HStack>
        <HStack gap={2}>
          <Box 
            w="12px" 
            h="12px" 
            borderRadius="full" 
            bg={signalColors[currentSignal]}
            boxShadow={`0 0 8px ${signalColors[currentSignal]}`}
          />
          <Text fontSize="sm" color="gray.500">
            {currentSignal.toUpperCase()}
          </Text>
        </HStack>
      </HStack>

      <VStack gap={4} align="stretch">
        <Box>
          <HStack justify="space-between" mb={1}>
            <HStack>
              <Text fontSize="sm" color="gray.600">🚗 Vehicles</Text>
            </HStack>
            <Text fontSize="sm" fontWeight="medium">
              {vehicleCount}
            </Text>
          </HStack>
          <Box 
            bg="gray.100" 
            h="8px" 
            borderRadius="full"
            overflow="hidden"
            position="relative"
          >
            <Box
              bg="blue.500"
              h="100%"
              width={`${(vehicleCount / maxVehicles) * 100}%`}
              borderRadius="full"
              transition="width 0.3s ease"
            />
          </Box>
        </Box>

        <Box>
          <HStack justify="space-between" mb={1}>
            <HStack>
              <Text fontSize="sm" color="gray.600">⏱️ Avg. Wait Time</Text>
            </HStack>
            <Text fontSize="sm" fontWeight="medium">
              {avgWaitTime}s
            </Text>
          </HStack>
          <Box 
            bg="gray.100" 
            h="8px" 
            borderRadius="full"
            overflow="hidden"
            position="relative"
          >
            <Box
              bg="orange.500"
              h="100%"
              width={`${Math.min(avgWaitTime * 10, 100)}%`}
              borderRadius="full"
              transition="width 0.3s ease"
            />
          </Box>
        </Box>
      </VStack>
    </Box>
  );
};
