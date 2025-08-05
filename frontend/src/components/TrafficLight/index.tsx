import { Box, VStack } from '@chakra-ui/react';
import { useEffect, useState } from 'react';

type LightColor = 'red' | 'yellow' | 'green';

interface TrafficLightProps {
  activeColor: LightColor;
  size?: 'sm' | 'md' | 'lg';
}

export const TrafficLight = ({ 
  activeColor = 'red', 
  size = 'md' 
}: TrafficLightProps) => {
  const [active, setActive] = useState<LightColor>(activeColor);


  useEffect(() => {
    setActive(activeColor);
  }, [activeColor]);

  const sizeMap = {
    sm: { lightSize: 6, padding: 2 },
    md: { lightSize: 8, padding: 3 },
    lg: { lightSize: 12, padding: 4 },
  };

  const { lightSize, padding } = sizeMap[size];

  const Light = ({ color }: { color: LightColor }) => (
    <Box
      w={`${lightSize * 2}px`}
      h={`${lightSize * 2}px`}
      borderRadius="full"
      bg={`${color}.${active === color ? '500' : '100'}`}
      borderWidth="2px"
      borderColor={`${color}.700`}
      opacity={active === color ? 1 : 0.3}
      transition="all 0.3s ease-in-out"
      _before={{
        content: '""',
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: `${lightSize * 0.8}px`,
        height: `${lightSize * 0.8}px`,
        borderRadius: '50%',
        bg: 'white',
        opacity: active === color ? 0.1 : 0,
        transition: 'opacity 0.3s ease-in-out',
      }}
      position="relative"
      overflow="hidden"
    />
  );

  return (
    <VStack
      p={`${padding}px`}
      bg="gray.800"
      borderRadius="lg"
      gap={`${padding}px`}
      display="inline-flex"
      alignItems="center"
      boxShadow="lg"
    >
      <Light color="red" />
      <Light color="yellow" />
      <Light color="green" />
    </VStack>
  );
};
