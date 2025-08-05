import { Box, Container, Heading, Flex, Text } from '@chakra-ui/react'
import type { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export const Layout = ({ children }: LayoutProps) => {
  return (
    <Box minH="100%" bg="gray.50" display="flex" flexDirection="column" flex="1">
      <Box as="header" bg="blue.600" color="white" py={4} boxShadow="md" width="100%">
        <Container maxW="container.xl">
          <Flex justify="space-between" align="center">
            <Heading as="h1" size="lg" display="flex" alignItems="center" gap={2}>
              <span>🚦</span>
              <span>Smart Traffic Control</span>
            </Heading>
            <Text fontSize="sm" opacity={0.8} display={['none', 'block']}>
              Real-time Monitoring System
            </Text>
          </Flex>
        </Container>
      </Box>

      <Box flex="1" width="100%" py={8}>
        <Container maxW="container.xl" height="100%">
          {children}
        </Container>
      </Box>

      <Box as="footer" bg="gray.100" py={4} width="100%">
        <Container maxW="container.xl" textAlign="center" color="gray.600" fontSize="sm">
          &copy; {new Date().getFullYear()} Smart Traffic Control System
        </Container>
      </Box>
    </Box>
  )
}
