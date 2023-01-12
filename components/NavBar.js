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
  MenuDivider,
} from '@chakra-ui/react'
import { ChevronDownIcon } from '@chakra-ui/icons'
import { FormattedMessage } from 'react-intl'
import Cookies from 'js-cookie'
import axios from 'axios'

export default function NavBar() {
  const router = useRouter()
  const [signedIn, setSignedIn] = useState(false)
  const [username, setUsername] = useState(null)
  const [displayName, setDisplayName] = useState(null)

  useEffect(() => {
    const signedInCookies = typeof Cookies.get('token') === 'string'
    setSignedIn(signedInCookies)
    setUsername(Cookies.get('username'))
    if (signedInCookies) {
      ;(async () => {
        const response = await axios.post(
          '/api/profile/get',
          {},
          {
            headers: {
              username: Cookies.get('username'),
            },
          },
        )
        setDisplayName(response.data.displayName)
      })()
    }
  }, [])

  async function signOut() {
    await axios.post(
      '/api/user/sign-out',
      {},
      {
        headers: {
          username: Cookies.get('username'),
          token: Cookies.get('token'),
        },
      },
    )
    Cookies.remove('username')
    Cookies.remove('token')
    window?.location.reload()
  }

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
            <MenuButton
              as={Button}
              rightIcon={<ChevronDownIcon />}
              fontSize="sm"
              background="transparent"
            >
              {displayName ? displayName : username}
            </MenuButton>
            <MenuList>
              <MenuItem as={NextLink} href={`/user/${username}`}>
                <FormattedMessage id="navbar.menu.profile" />
              </MenuItem>
              <MenuDivider />
              <MenuItem onClick={signOut}>
                <FormattedMessage id="auth.signOut" />
              </MenuItem>
            </MenuList>
          </Menu>
        ) : (
          <>
            <Button size="md" colorScheme="brand" as={NextLink} href="/sign-up">
              <FormattedMessage id="auth.signUp" />
            </Button>
            <Button size="md" as={NextLink} href="/sign-in">
              <FormattedMessage id="auth.signIn" />
            </Button>
          </>
        )}
      </HStack>
    </Flex>
  )
}
