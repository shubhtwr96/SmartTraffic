import React from 'react';
import { Box, Text, VStack, useColorModeValue } from '@chakra-ui/react';

interface TrafficFlowVisualizationProps {
  northSouthFlow: number;
  eastWestFlow: number;
  northSouthSignal: 'red' | 'yellow' | 'green';
  eastWestSignal: 'red' | 'yellow' | 'green';
}

export const TrafficFlowVisualization: React.FC<TrafficFlowVisualizationProps> = ({
  northSouthFlow,
  eastWestFlow,
  northSouthSignal,
  eastWestSignal,
}) => {
  const bgColor = useColorModeValue('gray.100', 'gray.700');
  const roadColor = useColorModeValue('gray.400', 'gray.600');
  
  const signalColors = {
    red: 'red.500',
    yellow: 'yellow.500',
    green: 'green.500',
  };

  return (
    <VStack spacing={4} p={4} bg={bgColor} borderRadius="md" boxShadow="sm" width="100%">
      <Text fontWeight="bold" fontSize="lg">Traffic Flow</Text>
      <Box 
        position="relative" 
        width="100%" 
        maxW="400px" 
        height="300px"
        bg="white"
        borderRadius="md"
        overflow="hidden"
      >
        {/* North-South Road */}
        <Box
          position="absolute"
          left="50%"
          top={0}
          transform="translateX(-50%)"
          width="40%"
          height="100%"
          bg={roadColor}
          zIndex={1}
        >
          <Box
            position="absolute"
            left="50%"
            top={0}
            transform="translateX(-50%)"
            width="100%"
            height={`${northSouthFlow}%`}
            bg={signalColors[northSouthSignal]}
            opacity={0.7}
            transition="height 0.5s ease-in-out"
          />
        </Box>
        
        {/* East-West Road */}
        <Box
          position="absolute"
          left={0}
          top="50%"
          transform="translateY(-50%)"
          width="100%"
          height="40%"
          bg={roadColor}
          zIndex={1}
        >
          <Box
            position="absolute"
            left={0}
            top="50%"
            transform="translateY(-50%)"
            width={`${eastWestFlow}%`}
            height="100%"
            bg={signalColors[eastWestSignal]}
            opacity={0.7}
            transition="width 0.5s ease-in-out"
          />
        </Box>
        
        {/* Intersection */}
        <Box
          position="absolute"
          left="30%"
          top="30%"
          width="40%"
          height="40%"
          bg={roadColor}
          zIndex={2}
        >
          <Box
            position="absolute"
            left="50%"
            top="50%"
            transform="translate(-50%, -50%)"
            width="60%"
            height="60%"
            bg={bgColor}
            borderRadius="50%"
            zIndex={3}
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontSize="sm"
            fontWeight="bold"
          >
            Intersection
          </Box>
        </Box>
        
        {/* Signal Indicators */}
        <Box position="absolute" left={4} top={4} zIndex={4}>
          <SignalIndicator direction="North" signal={northSouthSignal} />
        </Box>
        <Box position="absolute" right={4} top={4} zIndex={4}>
          <SignalIndicator direction="East" signal={eastWestSignal} />
        </Box>
        <Box position="absolute" left={4} bottom={4} zIndex={4}>
          <SignalIndicator direction="South" signal={northSouthSignal} />
        </Box>
        <Box position="absolute" right={4} bottom={4} zIndex={4}>
          <SignalIndicator direction="West" signal={eastWestSignal} />
        </Box>
      </Box>
    </VStack>
  );
};

const SignalIndicator: React.FC<{ direction: string; signal: 'red' | 'yellow' | 'green' }> = ({ 
  direction, 
  signal 
}) => {
  const signalColors = {
    red: 'red.500',
    yellow: 'yellow.500',
    green: 'green.500',
  };
  
  return (
    <VStack spacing={1}>
      <Text fontSize="xs" fontWeight="bold">{direction}</Text>
      <Box 
        width="16px" 
        height="16px" 
        borderRadius="full" 
        bg={signalColors[signal]}
        boxShadow="0 0 5px rgba(0,0,0,0.3)"
      />
    </VStack>
  );
};
