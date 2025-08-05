import React from 'react';
import { 
  Box, 
  Button, 
  HStack, 
  Text, 
  VStack, 
  Input
} from '@chakra-ui/react';
import { useState } from 'react';

interface TimingConfig {
  red: number;
  yellow: number;
  green: number;
}

interface SignalTimingControlProps {
  initialTiming?: TimingConfig;
  onTimingChange?: (timing: TimingConfig) => void;
  isManualControl?: boolean;
  onToggleManual?: (isManual: boolean) => void;
}

export const SignalTimingControl = ({
  initialTiming = { red: 30, yellow: 3, green: 27 },
  onTimingChange,
  isManualControl = false,
  onToggleManual,
}: SignalTimingControlProps) => {
  const [timing, setTiming] = useState<TimingConfig>(initialTiming);
  const [isEditing, setIsEditing] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const handleTimingChange = (key: keyof TimingConfig, value: number) => {
    const newTiming = { ...timing, [key]: value };
    setTiming(newTiming);
    onTimingChange?.(newTiming);
  };

  const handleSave = () => {
    setIsEditing(false);
    setNotification({ message: 'Timing updated successfully', type: 'success' });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleToggleManual = () => {
    const newState = !isManualControl;
    onToggleManual?.(newState);
    setNotification({ 
      message: newState ? 'Manual Control Enabled' : 'Automatic Control Enabled', 
      type: 'info' 
    });
    setTimeout(() => setNotification(null), 2000);
  };

  const TimingInput = ({ label, value, onChange, color }: {
    label: string;
    value: number;
    onChange: (value: number) => void;
    color: string;
  }) => {
    const [inputValue, setInputValue] = useState(value.toString());

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInputValue(newValue);
      const numValue = parseInt(newValue);
      if (!isNaN(numValue)) {
        onChange(numValue);
      }
    };


    React.useEffect(() => {
      setInputValue(value.toString());
    }, [value]);

    return (
      <Box>
        <Text fontSize="sm" color="gray.600" mb={1}>
          {label}
        </Text>
        <Input
          type="number"
          value={inputValue}
          min={1}
          max={300}
          onChange={handleChange}
          disabled={!isEditing}
          width="100%"
          borderColor={isEditing ? color : 'gray.200'}
          _focus={{ 
            borderColor: color, 
            boxShadow: `0 0 0 1px ${color}`,
            borderWidth: '2px'
          }}
          _disabled={{
            opacity: 1,
            bg: 'gray.50',
            cursor: 'not-allowed'
          }}
        />
      </Box>
    );
  };

  return (
    <Box 
      borderWidth="1px" 
      borderRadius="lg" 
      p={4}
      bg="white"
      boxShadow="sm"
      width="100%"
    >
      <HStack justify="space-between" mb={4}>
        <Box>
          <Text fontSize="lg" fontWeight="bold" color="gray.800" mb={1}>
            Signal Timing Control
          </Text>
          <Text fontSize="sm" color="gray.500">
            {isManualControl 
              ? 'Manual Control Active' 
              : 'Automatic Traffic Control'}
          </Text>
        </Box>
        <Button
          size="md"
          colorScheme={isManualControl ? 'red' : 'green'}
          variant="solid"
          onClick={handleToggleManual}
          aria-label={isManualControl ? 'Switch to automatic mode' : 'Switch to manual mode'}
          title={isManualControl 
            ? 'Click to return to automatic control' 
            : 'Click to take manual control of traffic lights'}
          _hover={{
            transform: 'scale(1.05)',
            boxShadow: isManualControl 
              ? '0 0 0 3px rgba(229, 62, 62, 0.3)' 
              : '0 0 0 3px rgba(72, 187, 120, 0.3)'
          }}
          _active={{
            transform: 'scale(0.98)'
          }}
          transition="all 0.2s"
          fontWeight="bold"
          letterSpacing="0.5px"
          textTransform="uppercase"
          fontSize="sm"
          px={6}
          py={5}
          borderRadius="md"
          boxShadow={isManualControl 
            ? '0 4px 0 0 rgba(197, 48, 48, 0.5)' 
            : '0 4px 0 0 rgba(56, 161, 105, 0.5)'}
        >
          {isManualControl ? '🔄 Return to Auto' : '🛠️ Activate Manual Control'}
        </Button>
      </HStack>

      <VStack gap={4} align="stretch">
        <TimingInput
          label="Red Light Duration (sec)"
          value={timing.red}
          onChange={(val) => handleTimingChange('red', val)}
          color="red.500"
        />
        
        <TimingInput
          label="Yellow Light Duration (sec)"
          value={timing.yellow}
          onChange={(val) => handleTimingChange('yellow', val)}
          color="yellow.500"
        />
        
        <TimingInput
          label="Green Light Duration (sec)"
          value={timing.green}
          onChange={(val) => handleTimingChange('green', val)}
          color="green.500"
        />

        <HStack gap={4} pt={2}>
          {isEditing ? (
            <>
              <Button 
                colorScheme="blue" 
                onClick={handleSave}
                flex={1}
                bg="#3182ce"
                _hover={{
                  bg: '#2c5282',
                  transform: 'translateY(-1px)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                _active={{
                  transform: 'translateY(0)'
                }}
                fontWeight="bold"
                letterSpacing="0.5px"
                textTransform="uppercase"
                fontSize="sm"
                py={2}
                borderRadius="md"
                boxShadow="0 2px 0 0 rgba(49, 130, 206, 0.5)"
              >
                💾 Save Changes
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setTiming(initialTiming);
                  setIsEditing(false);
                }}
                flex={1}
                colorScheme="red"
                color="red.600"
                borderColor="red.300"
                _hover={{
                  bg: 'red.50',
                  transform: 'translateY(-1px)',
                  borderColor: 'red.400',
                  color: 'red.700'
                }}
                _active={{
                  transform: 'translateY(0)',
                  bg: 'red.100'
                }}
                fontWeight="medium"
                letterSpacing="0.5px"
                fontSize="sm"
                py={2}
                borderRadius="md"
              >
                ❌ Cancel
              </Button>
            </>
          ) : (
            <Button 
              colorScheme="blue" 
              variant="outline" 
              onClick={() => setIsEditing(true)}
              width="100%"
              borderWidth="2px"
              borderColor="blue.400"
              color="blue.600"
              _hover={{
                bg: 'blue.50',
                transform: 'translateY(-1px)',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}
              _active={{
                transform: 'translateY(0)'
              }}
              fontWeight="bold"
              letterSpacing="0.5px"
              textTransform="uppercase"
              fontSize="sm"
              py={2}
              borderRadius="md"
            >
              ✏️ Edit Timings
            </Button>
          )}
        </HStack>

        {notification && (
          <Box 
            mt={4} 
            p={3} 
            bg={notification.type === 'success' ? 'green.50' : 'blue.50'}
            color={notification.type === 'success' ? 'green.800' : 'blue.800'}
            borderRadius="md" 
            borderLeft="4px" 
            borderColor={notification.type === 'success' ? 'green.500' : 'blue.500'}
          >
            <Text fontSize="sm">
              {notification.message}
            </Text>
          </Box>
        )}
        
        {isManualControl && !notification && (
          <Box 
            mt={4} 
            p={3} 
            bg="blue.50" 
            color="blue.800"
            borderRadius="md" 
            borderLeft="4px" 
            borderColor="blue.500"
          >
            <Text fontSize="sm">
              Manual control is active. The system will use these timings until automatic control is restored.
            </Text>
          </Box>
        )}
      </VStack>
    </Box>
  );
};
