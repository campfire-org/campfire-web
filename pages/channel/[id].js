import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import {
  Container,
  Text,
  Heading,
  Button,
  Stack,
  HStack,
  Box,
  Tabs,
  TabList,
  Tab,
  TabPanel,
  TabPanels,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionIcon,
  AccordionPanel,
  Flex,
  Spacer,
  Center,
  Wrap,
  WrapItem,
  Avatar,
  Tooltip,
  StackDivider,
  Badge,
} from '@chakra-ui/react'
import { EditIcon, ArrowForwardIcon } from '@chakra-ui/icons'
import axios from 'axios'
import Cookies from 'js-cookie'
import { FormattedMessage, injectIntl } from 'react-intl'
import NextLink from 'next/link'
import CircleIcon from '../../components/CircleIcon'

function ChannelPage({ intl }) {
  const router = useRouter()
  const channelId = router.query.id
  const [username, setUsername] = useState(null)
  const [channelInfo, setChannelInfo] = useState(null)
  const [scheduleInfo, setScheduleInfo] = useState({})
  const [isLive, setIsLive] = useState(null)
  const [liveSchedule, setLiveSchedule] = useState(null)

  useEffect(() => {
    setUsername(Cookies.get('username'))
  }, [])

  useEffect(() => {
    ;(async () => {
      if (typeof channelId === 'string') {
        if (channelInfo === null) {
          const fetchedChannelInfo = await axios.post(
            '/api/channel/get',
            {},
            { headers: { 'channel-id': channelId } },
          )
          setChannelInfo(fetchedChannelInfo.data)
        }

        if (isLive === null) {
          const fetchedIsLive = await axios.post(
            '/api/channel/is-live',
            {},
            { headers: { 'channel-id': channelId } },
          )
          setIsLive(fetchedIsLive.data?.isLive)
          setLiveSchedule(fetchedIsLive.data?.liveSchedule)
        }
      }
    })()
  }, [channelId])

  useEffect(() => {
    ;(async () => {
      channelInfo?.schedules?.map(async (scheduleId) => {
        if (typeof scheduleInfo[scheduleId] === 'undefined') {
          const fetchedScheduleInfo = await axios.post(
            '/api/schedule/get',
            {},
            { headers: { 'schedule-id': scheduleId } },
          )
          setScheduleInfo((x) => ({
            ...x,
            [scheduleId]: fetchedScheduleInfo.data,
          }))
        }
      })
    })()
  }, [channelInfo])

  return (
    <Container maxWidth="container.md" paddingY={8}>
      <Stack spacing={8}>
        <Flex>
          <Box>
            {channelInfo?.name ? (
              <>
                <Text fontWeight={700} color="GrayText">
                  #{channelId}
                </Text>
                <Heading>{channelInfo.name}</Heading>
              </>
            ) : (
              <Heading size="md">#{channelId}</Heading>
            )}
            {typeof channelInfo?.owners?.find(
              (user) => user?.username === username,
            ) !== 'undefined' ? (
              // TODO: Implement edit channels
              <Button
                size="sm"
                marginTop={4}
                leftIcon={<EditIcon />}
                isDisabled
              >
                {intl.formatMessage({ id: 'edit' })}
              </Button>
            ) : null}
          </Box>
          <Spacer />
          <Center>
            <Button
              as={NextLink}
              href={`/play/${channelId}`}
              rightIcon={<ArrowForwardIcon />}
              colorScheme={isLive ? 'brand' : null}
            >
              <FormattedMessage id="join" />
            </Button>
          </Center>
        </Flex>
        <Box>
          <Tabs>
            <TabList>
              <Tab>
                <FormattedMessage id="schedules" />
              </Tab>
            </TabList>
            <TabPanels>
              <TabPanel paddingX={0}>
                <Accordion defaultIndex={[0]} allowMultiple>
                  {channelInfo?.schedules?.map((scheduleId) => (
                    <AccordionItem key={scheduleId}>
                      <AccordionButton>
                        <HStack flex="1" textAlign="left">
                          <Heading size="md">#{scheduleId}</Heading>
                          {liveSchedule === scheduleId ? (
                            <Badge colorScheme="brand">
                              <HStack spacing={1}>
                                <CircleIcon />
                                <Text>
                                  <FormattedMessage id="live" />
                                </Text>
                              </HStack>
                            </Badge>
                          ) : null}
                          {/* TODO: Add relative time */}
                        </HStack>
                        <AccordionIcon />
                      </AccordionButton>
                      <AccordionPanel>
                        <HStack divider={<StackDivider />}>
                          <Text
                            fontSize="xs"
                            textTransform="uppercase"
                            fontWeight={700}
                            color="GrayText"
                          >
                            {(() => {
                              const s = new Date(
                                scheduleInfo[scheduleId]?.startTime,
                              )
                              const day = [
                                'Sun',
                                'Mon',
                                'Tue',
                                'Wed',
                                'Thu',
                                'Fri',
                                'Sat',
                              ][s.getDay()]
                              return `${day} · ${s.getFullYear()}/${
                                s.getMonth() + 1
                              }/${s.getDate()} · ${s.getHours()}:${
                                s.getMinutes() < 10
                                  ? '0' + s.getMinutes()
                                  : s.getMinutes()
                              }`
                            })()}
                          </Text>
                          <Wrap>
                            {scheduleInfo[scheduleId]?.owners?.map(
                              ({ username }) => (
                                <WrapItem key={username}>
                                  <Tooltip label={'@' + username}>
                                    <Avatar
                                      name={username}
                                      size="2xs"
                                      as={NextLink}
                                      href={`/user/${username}`}
                                    />
                                  </Tooltip>
                                </WrapItem>
                              ),
                            )}
                          </Wrap>
                        </HStack>
                      </AccordionPanel>
                    </AccordionItem>
                  ))}
                </Accordion>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      </Stack>
    </Container>
  )
}

export default injectIntl(ChannelPage)
