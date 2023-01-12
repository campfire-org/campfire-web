import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import {
  Container,
  Heading,
  Stack,
  StackDivider,
  Avatar,
  Badge,
  Box,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Text,
  useColorModeValue,
} from '@chakra-ui/react'
import axios from 'axios'
import { FormattedMessage } from 'react-intl'

function Profile() {
  const router = useRouter()
  const { username } = router.query
  const [displayName, setDisplayName] = useState(null)
  const [userInfo, setUserInfo] = useState(null)

  useEffect(() => {
    ;(async () => {
      if (typeof username === 'string') {
        const fetchedProfileInfo = await axios.post(
          '/api/profile/get',
          {},
          {
            headers: {
              username: username,
            },
          },
        )
        setDisplayName(fetchedProfileInfo.data.displayName)

        const fetchedUserInfo = await axios.post(
          '/api/user/get',
          {},
          {
            headers: {
              username: username,
            },
          },
        )
        setUserInfo(fetchedUserInfo.data)
      }
    })()
  }, [username])

  return (
    <Container maxWidth="container.md" paddingY={8}>
      <Stack spacing={8}>
        <Box>
          <Avatar size="2xl" name={displayName} marginBottom={2} />
          {displayName ? <Heading>{displayName}</Heading> : null}
          <Heading fontWeight={100} size="md">
            @{username}
          </Heading>
          {userInfo?.isSuperuser ? (
            <Badge colorScheme="blue">Superuser</Badge>
          ) : null}
        </Box>
        <Box>
          <Tabs>
            <TabList>
              <Tab>
                <FormattedMessage id="user.channels" />
              </Tab>
            </TabList>
            <TabPanels>
              <TabPanel paddingX={0}>
                <Stack divider={<StackDivider />} spacing={1}>
                  {userInfo?.channels?.map((x) => (
                    <Box
                      key={x?.id}
                      as={NextLink}
                      href={`/channel/${x.id}`}
                      textAlign="left"
                      padding={4}
                      transitionDuration="normal"
                      transitionProperty="background"
                      borderRadius="md"
                      _hover={{
                        background: useColorModeValue(
                          'gray.200',
                          'whiteAlpha.300',
                        ),
                      }}
                      _active={{
                        background: useColorModeValue(
                          'gray.300',
                          'whiteAlpha.400',
                        ),
                      }}
                      _focusVisible={{
                        boxShadow: 'outline',
                      }}
                    >
                      <Text fontWeight={700} color="GrayText">
                        #{x?.id}
                      </Text>
                      <Heading size="md">{x?.name}</Heading>
                    </Box>
                  ))}
                </Stack>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Stack>
    </Container>
  )
}

export default Profile
