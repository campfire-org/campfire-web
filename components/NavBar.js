import React from 'react'
import { useRouter } from 'next/router'
import { Flex, Spacer, Box, Button, HStack } from '@chakra-ui/react'

export default function NavBar() {
  const router = useRouter()

  return (
    <Flex padding={2}>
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
