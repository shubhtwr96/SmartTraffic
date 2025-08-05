import React from 'react';
import { 
  VStack, 
  HStack, 
  Text, 
  Box, 
  Progress, 
  Tooltip,
  useColorModeValue
} from '@chakra-ui/react';
import { 
  FaCar, 
  FaClock, 
  FaTrafficLight, 
  FaTachometerAlt,
  FaInfoCircle
} from 'react-icons/fa';

interface MetricItemProps {
  icon: React.ReactElement;
  label: string;
  value: string | number;
  description?: string;
  progressValue?: number;
  colorScheme?: string;
}

const MetricItem: React.FC<MetricItemProps> = ({
  icon,
  label,
  value,
  description,
  progressValue,
  colorScheme = 'blue'
}) => {
  return (
    <Box 
      p={4} 
      bg={useColorModeValue('white', 'gray.700')} 
      borderRadius="md"
      boxShadow="sm"
      width="100%"
    >
      <HStack spacing={3} mb={2}>
        <Box color={`${colorScheme}.500`}>
          {icon}
        </Box>
        <HStack spacing={1} align="baseline">
          <Text fontSize="md" fontWeight="medium">{label}</Text>
          {description && (
            <Tooltip label={description} hasArrow>
              <Box as="span" color="gray.500">
                <FaInfoCircle size="0.8em" />
              </Box>
            </Tooltip>
          )}
        </HStack>
      </HStack>
      
      <Text fontSize="2xl" fontWeight="bold" mb={2}>
        {value}
      </Text>
      
      {progressValue !== undefined && (
        <Progress 
          value={progressValue} 
          size="sm" 
          colorScheme={colorScheme}
          borderRadius="full"
          bg={useColorModeValue('gray.100', 'gray.600')}
        />
      )}
    </Box>
  );
};

interface PerformanceMetricsProps {
  avgWaitTime: number;
  trafficFlow: number;
  signalEfficiency: number;
  vehiclesProcessed: number;
  emergencyMode?: boolean;
}

export const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({
  avgWaitTime,
  trafficFlow,
  signalEfficiency,
  vehiclesProcessed,
  emergencyMode = false
}) => {
  const getEfficiencyColor = (value: number) => {
    if (value < 40) return 'red';
    if (value < 70) return 'yellow';
    return 'green';
  };

  const efficiencyColor = getEfficiencyColor(signalEfficiency);
  
  return (
    <VStack spacing={4} p={4} bg={useColorModeValue('gray.50', 'gray.800')} borderRadius="md" width="100%">
      <HStack width="100%" justify="space-between" align="center">
        <Text fontSize="lg" fontWeight="bold">Performance Metrics</Text>
        {emergencyMode && (
          <Box 
            as="span" 
            bg="red.100" 
            color="red.700" 
            px={2} 
            py={1} 
            borderRadius="md"
            fontSize="sm"
            fontWeight="medium"
          >
            Emergency Mode Active
          </Box>
        )}
      </HStack>
      
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} width="100%">
        <MetricItem
          icon={<FaClock />}
          label="Avg. Wait Time"
          value={`${avgWaitTime}s`}
          description="Average waiting time per vehicle"
          colorScheme="blue"
        />
        
        <MetricItem
          icon={<FaCar />}
          label="Vehicles Processed"
          value={vehiclesProcessed}
          description="Total vehicles processed today"
          colorScheme="green"
        />
        
        <MetricItem
          icon={<FaTachometerAlt />}
          label="Traffic Flow"
          value={`${Math.round(trafficFlow)}%`}
          progressValue={trafficFlow}
          description="Current traffic flow efficiency"
          colorScheme={trafficFlow > 70 ? 'green' : trafficFlow > 40 ? 'yellow' : 'red'}
        />
        
        <MetricItem
          icon={<FaTrafficLight />}
          label="Signal Efficiency"
          value={`${Math.round(signalEfficiency)}%`}
          progressValue={signalEfficiency}
          description="Overall signal timing efficiency"
          colorScheme={efficiencyColor}
        />
      </SimpleGrid>
    </VStack>
  );
};


const SimpleGrid: React.FC<{ 
  columns: { base: number; md: number };
  spacing: number;
  width: string;
  children: React.ReactNode;
}> = ({ columns, spacing, width, children }) => {
  return (
    <Box 
      display="grid" 
      gridTemplateColumns={{ 
        base: `repeat(${columns.base}, 1fr)`, 
        md: `repeat(${columns.md}, 1fr)` 
      }}
      gap={spacing}
      width={width}
    >
      {children}
    </Box>
  );
};
