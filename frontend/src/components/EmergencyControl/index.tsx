import React, { useState } from 'react';
import { 
  Button, 
  VStack, 
  Text, 
  useDisclosure, 
  Modal, 
  ModalOverlay, 
  ModalContent, 
  ModalHeader, 
  ModalFooter, 
  ModalBody, 
  ModalCloseButton,
  Select,
  HStack,
  Icon,
  useToast,
  Box
} from '@chakra-ui/react';
import { FaAmbulance, FaFireExtinguisher, FaExclamationTriangle } from 'react-icons/fa';

type EmergencyType = 'ambulance' | 'fire' | 'police' | 'none';

export const EmergencyControl: React.FC<{
  onEmergencyActivated: (type: EmergencyType, direction: 'north' | 'south' | 'east' | 'west') => void;
  onEmergencyDeactivated: () => void;
}> = ({ onEmergencyActivated, onEmergencyDeactivated }) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [emergencyType, setEmergencyType] = useState<EmergencyType>('ambulance');
  const [direction, setDirection] = useState<'north' | 'south' | 'east' | 'west'>('north');
  const [isActive, setIsActive] = useState(false);
  const toast = useToast();

  const emergencyIcons = {
    ambulance: FaAmbulance,
    fire: FaFireExtinguisher,
    police: FaExclamationTriangle,
    none: FaExclamationTriangle,
  };

  const emergencyColors = {
    ambulance: 'red',
    fire: 'orange',
    police: 'blue',
    none: 'gray',
  };

  const handleActivateEmergency = () => {
    if (emergencyType === 'none') {
      toast({
        title: 'Select emergency type',
        description: 'Please select an emergency vehicle type',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    
    onEmergencyActivated(emergencyType, direction);
    setIsActive(true);
    onClose();
    
    toast({
      title: 'Emergency Mode Activated',
      description: `Priority given to ${emergencyType} traveling ${direction}`,
      status: 'error',
      duration: 5000,
      isClosable: true,
    });
  };

  const handleDeactivateEmergency = () => {
    onEmergencyDeactivated();
    setIsActive(false);
    
    toast({
      title: 'Emergency Mode Deactivated',
      description: 'Normal traffic flow resumed',
      status: 'success',
      duration: 3000,
      isClosable: true,
    });
  };

  return (
    <VStack spacing={4} p={4} bg="white" borderRadius="md" boxShadow="sm" width="100%">
      <Text fontWeight="bold" fontSize="lg">Emergency Control</Text>
      
      {isActive ? (
        <VStack spacing={4} width="100%">
          <Box 
            p={4} 
            bg={`${emergencyColors[emergencyType]}.100`} 
            borderRadius="md" 
            width="100%"
            textAlign="center"
          >
            <HStack justify="center" spacing={2} mb={2}>
              <Icon as={emergencyIcons[emergencyType]} color={`${emergencyColors[emergencyType]}.600`} />
              <Text fontWeight="bold" color={`${emergencyColors[emergencyType]}.800`}>
                {emergencyType.charAt(0).toUpperCase() + emergencyType.slice(1)} Emergency Active
              </Text>
            </HStack>
            <Text fontSize="sm" color="gray.600">
              Priority given to {direction}-bound traffic
            </Text>
          </Box>
          <Button 
            colorScheme="red" 
            variant="outline" 
            onClick={handleDeactivateEmergency}
            leftIcon={<FaExclamationTriangle />}
            width="100%"
          >
            End Emergency Mode
          </Button>
        </VStack>
      ) : (
        <Button 
          colorScheme="red" 
          onClick={onOpen}
          leftIcon={<FaExclamationTriangle />}
          width="100%"
        >
          Activate Emergency Mode
        </Button>
      )}

      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Activate Emergency Mode</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Box width="100%">
                <Text mb={2} fontWeight="medium">Emergency Type</Text>
                <Select 
                  value={emergencyType}
                  onChange={(e) => setEmergencyType(e.target.value as EmergencyType)}
                >
                  <option value="ambulance">Ambulance</option>
                  <option value="fire">Fire Truck</option>
                  <option value="police">Police Vehicle</option>
                </Select>
              </Box>
              
              <Box width="100%">
                <Text mb={2} fontWeight="medium">Approach Direction</Text>
                <Select 
                  value={direction}
                  onChange={(e) => setDirection(e.target.value as any)}
                >
                  <option value="north">Northbound</option>
                  <option value="south">Southbound</option>
                  <option value="east">Eastbound</option>
                  <option value="west">Westbound</option>
                </Select>
              </Box>
            </VStack>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button 
              colorScheme="red" 
              onClick={handleActivateEmergency}
              leftIcon={<FaExclamationTriangle />}
            >
              Activate Emergency Mode
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </VStack>
  );
};
