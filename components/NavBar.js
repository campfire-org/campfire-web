import React, { useState, useEffect } from 'react'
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
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from '@chakra-ui/react'
import { ChevronDownIcon } from '@chakra-ui/icons'
import { FormattedMessage } from 'react-intl'
import Cookies from 'js-cookie'

export default function NavBar() {
  const router = useRouter()
  const [signedIn, setSignedIn] = useState(false)
  const [username, setUsername] = useState(null)

  useEffect(() => {
    setSignedIn(typeof Cookies.get('token') === 'string')
    setUsername(Cookies.get('username'))
  })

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
        {signedIn ? (
          <Menu>
            {/* TODO: Implement sign out and about */}
            <MenuButton as={Button} rightIcon={<ChevronDownIcon />} disabled>
              {username}
            </MenuButton>
            <MenuList>
              <MenuItem disabled>
                <FormattedMessage id="auth.signOut" />
              </MenuItem>
              <MenuItem disabled>
                <FormattedMessage id="about.about" />
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          <>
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
          </>
        )}
      </HStack>
    </Flex>
  )
}
