import React from 'react'
import NextLink from 'next/link'
import { useRouter } from 'next/router'
import {
  Flex,
  Heading,
  Box,
  Spacer,
  Button,
  HStack,
  Link,
} from '@chakra-ui/react'

export default function NavBar() {
  const router = useRouter()

  return (
    <Flex padding={2} alignItems="center" gap="2">
      <Box padding="2">
        <Heading size="md">
          <Link as={NextLink} href="/">
            Campfire
          </Link>
        </Heading>
      </Box>
      <Spacer />
      <HStack spacing={2}>
        <Button
          size="sm"
          colorScheme="brand"
          onClick={() => {
            router.push('/sign-up')
          }}
        >
          Sign Up
        </Button>
        <Button
          size="sm"
          onClick={() => {
            router.push('/sign-in')
          }}
        >
          Sign In
        </Button>
      </HStack>
    </Flex>
  )
}
