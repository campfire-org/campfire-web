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
import { FormattedMessage } from 'react-intl'

export default function NavBar() {
  const router = useRouter()

  return (
    <Flex padding={2} alignItems="center" gap="2">
      <Box padding="2">
        <Heading size="md">
          <Link as={NextLink} href="/">
            <FormattedMessage id="brand.name" />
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
          <FormattedMessage id="auth.signUp" />
        </Button>
        <Button
          size="sm"
          onClick={() => {
            router.push('/sign-in')
          }}
        >
          <FormattedMessage id="auth.signIn" />
        </Button>
      </HStack>
    </Flex>
  )
}
