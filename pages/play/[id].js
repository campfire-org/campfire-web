import {
  Container,
  Flex,
  Box,
  Heading,
  Text,
  Stack,
  StackDivider,
  Progress,
  Button,
  Icon,
  Center,
  Spacer,
  Link,
} from '@chakra-ui/react'
import { StopIcon, PlayIcon } from '@heroicons/react/24/solid'
import styles from './[id].module.scss'
import { FormattedMessage } from 'react-intl'
import { useRouter } from 'next/router'
import NextLink from 'next/link'
import { useState, useEffect } from 'react'
import axios from 'axios'

function PlayerPage() {
  const router = useRouter()
  const channelId = router.query.id
  const [isPlaying, setIsPlaying] = useState(false)
  const [channelInfo, setChannelInfo] = useState(null)
  const [scheduleInfo, setScheduleInfo] = useState({})
  const [playlistInfo, setPlaylistInfo] = useState({})
  const [mediaInfo, setMediaInfo] = useState({})
  const [isLive, setIsLive] = useState(null)
  const [liveScheduleId, setLiveScheduleId] = useState(null)
  const [nowPlayingMedia, setNowPlayingMedia] = useState({})
  const [nowPlayingProgress, setNowPlayingProgress] = useState([0, 1]) // [played, total]
  const [now, setNow] = useState(new Date().getTime())
  const [sound, setSound] = useState(null)

  useEffect(() => {
    setSound(new Audio(nowPlayingMedia?.url))
  }, [])

  useEffect(() => {
    router.events.on('routeChangeStart', (url) => {
      window.location.href = url
    })
  }, [])

  function updateSound() {
    // allows 0.05s delay
    if (nowPlayingProgress[0] / 1000 - sound.currentTime > 0.05) {
      sound.currentTime = isNaN(nowPlayingProgress[0] / 1000)
        ? 0
        : (nowPlayingProgress[0] / 1000).toFixed(3)
    }
    if (
      typeof nowPlayingMedia?.url !== 'undefined' &&
      sound?.currentSrc !== encodeURI(nowPlayingMedia?.url)
    ) {
      sound.src = encodeURI(nowPlayingMedia?.url)
    }
    if (isPlaying !== !sound?.paused) {
      isPlaying ? sound?.play() : sound?.pause()
    }
  }

  function msToTime(duration) {
    var seconds = Math.floor((duration / 1000) % 60),
      minutes = Math.floor((duration / (1000 * 60)) % 60),
      hours = Math.floor((duration / (1000 * 60 * 60)) % 24)

    hours = hours == 0 ? '' : hours < 10 ? '0' + hours : hours
    minutes = minutes < 10 ? '0' + minutes : minutes
    seconds = seconds < 10 ? '0' + seconds : seconds

    return hours + hours ? ':' : '' + minutes + ':' + seconds
  }

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date().getTime())
    }, 500)

    return () => {
      clearInterval(id)
    }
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
          setLiveScheduleId(fetchedIsLive.data?.liveSchedule)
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
          fetchedScheduleInfo.data.startTime = new Date(
            fetchedScheduleInfo.data?.startTime,
          ).getTime()
          setScheduleInfo((x) => ({
            ...x,
            [scheduleId]: fetchedScheduleInfo.data,
          }))
        }
      })
    })()
  }, [channelInfo])

  useEffect(() => {
    ;(async () => {
      if (
        typeof scheduleInfo[liveScheduleId]?.playlistId === 'string' &&
        typeof playlistInfo[scheduleInfo[liveScheduleId]?.playlistId] ===
          'undefined'
      ) {
        const fetchedPlaylistInfo = await axios.post(
          '/api/playlist/get',
          {},
          {
            headers: { 'playlist-id': scheduleInfo[liveScheduleId].playlistId },
          },
        )
        setPlaylistInfo((x) => ({
          ...x,
          [scheduleInfo[liveScheduleId].playlistId]: fetchedPlaylistInfo.data,
        }))
      }
    })()
  }, [scheduleInfo, liveScheduleId])

  useEffect(() => {
    ;(async () => {
      for (const playlistId in playlistInfo) {
        if (Object.hasOwnProperty.call(playlistInfo, playlistId)) {
          playlistInfo[playlistId]?.items.map(async (mediaId) => {
            if (typeof mediaInfo[mediaId] === 'undefined') {
              // FIXME: Too many duplicated requests caused by state changes
              const fetchedMediaInfo = await axios.post(
                '/api/media/get',
                {},
                { headers: { 'media-id': mediaId } },
              )
              setMediaInfo((x) => ({ ...x, [mediaId]: fetchedMediaInfo.data }))
            }
          })
        }
      }
    })()
  }, [playlistInfo])

  useEffect(() => {
    const liveSchedule = scheduleInfo[liveScheduleId]
    const startTime = liveSchedule?.startTime
    const playlistItems = playlistInfo[liveSchedule?.playlistId]?.items?.map(
      (x) => ({ id: mediaInfo[x]?.id, duration: mediaInfo[x]?.duration }),
    )
    if (
      typeof liveSchedule !== 'undefined' &&
      typeof startTime !== 'undefined' &&
      typeof playlistItems !== 'undefined'
    ) {
      var current = {}
      var tempTime = startTime
      for (const item of playlistItems) {
        tempTime += item.duration
        if (tempTime > now) {
          tempTime -= item.duration
          current = item
          break
        }
      }
      setNowPlayingMedia(mediaInfo[current.id])
      setNowPlayingProgress([now - tempTime, mediaInfo[current.id]?.duration])
      updateSound()
    }
  }, [now])

  function ToggleIsPlaying(t = !isPlaying) {
    setIsPlaying(t)
    t ? sound?.play() : sound?.pause()
  }

  return (
    <Container maxWidth="container.lg">
      <Box className={styles.stack}>
        <Center className={styles.nowPlayingContainer}>
          <Stack className={styles.nowPlaying}>
            <Text
              fontSize="sm"
              textTransform="uppercase"
              fontWeight={700}
              color="GrayText"
            >
              <FormattedMessage id="nowPlaying" />
              <span>&nbsp;·&nbsp;</span>
              <Link as={NextLink} href={`/channel/${channelId}`}>
                <FormattedMessage id="channel" /> #{channelId}
              </Link>
            </Text>
            <Heading size="lg">{nowPlayingMedia?.title}</Heading>
            <Text>{nowPlayingMedia?.authors?.join(', ')}</Text>
            <Progress
              value={(nowPlayingProgress[0] / nowPlayingProgress[1]) * 100}
              size="xs"
              colorScheme={isPlaying ? 'brand' : 'gray'}
            />
            <Flex>
              <Text fontSize="xs" color="GrayText">
                {msToTime(nowPlayingProgress[0])}
              </Text>
              <Spacer />
              <Text fontSize="xs" color="GrayText">
                {msToTime(nowPlayingProgress[1])}
              </Text>
            </Flex>
            <Box>
              <Button
                leftIcon={
                  <Icon>{isPlaying ? <StopIcon /> : <PlayIcon />}</Icon>
                }
                colorScheme={isPlaying || !isLive ? 'gray' : 'brand'}
                isDisabled={!isLive}
                onClick={() => {
                  ToggleIsPlaying()
                }}
              >
                {isPlaying ? (
                  <FormattedMessage id="stop" />
                ) : (
                  <FormattedMessage id="play" />
                )}
              </Button>
            </Box>
          </Stack>
        </Center>
        <Box className={styles.playlist}>
          <Stack divider={<StackDivider />} spacing="4">
            <Heading
              size="xs"
              textTransform="uppercase"
              fontWeight={700}
              color="GrayText"
            >
              <FormattedMessage id="playingNext" />
            </Heading>
            {playlistInfo[scheduleInfo[liveScheduleId]?.playlistId]?.items?.map(
              (mediaId, key) => (
                <Box key={key}>
                  <Heading size="xs" opacity={0.9}>
                    {mediaInfo[mediaId]?.title}
                  </Heading>
                  <Text fontSize="sm" color="GrayText">
                    {mediaInfo[mediaId]?.authors?.join(', ')}
                  </Text>
                </Box>
              ),
            )}
          </Stack>
        </Box>
      </Box>
    </Container>
  )
}

export default PlayerPage
