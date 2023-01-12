import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { Container, Text, Heading, Button, Stack, Box } from '@chakra-ui/react'
import { EditIcon } from '@chakra-ui/icons'
import axios from 'axios'
import Cookies from 'js-cookie'
import { injectIntl } from 'react-intl'

function ChannelPage({ intl }) {
  const router = useRouter()
  const channelId = router.query.id
  const [username, setUsername] = useState(null)
  const [channelInfo, setChannelInfo] = useState(null)

  useEffect(() => {
    setUsername(Cookies.get('username'))
  }, [])

  useEffect(() => {
    ;(async () => {
      if (typeof channelId === 'string') {
        const fetchedChannelInfo = await axios.post(
          '/api/channel/get',
          {},
          { headers: { 'channel-id': channelId } },
        )
        setChannelInfo(fetchedChannelInfo.data)
      }
    })()
  }, [channelId])

  return (
    <Container maxWidth="container.md" paddingY={8}>
      <Stack spacing={8}>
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
          {channelInfo?.owners?.filter((x) => x.username === username).length <
          1 ? (
            // TODO: Implement edit channels
            <Button size="sm" marginTop={4} leftIcon={<EditIcon />} isDisabled>
              {intl.formatMessage({ id: 'edit' })}
            </Button>
          ) : null}
        </Box>
      </Stack>
    </Container>
  )
}

export default injectIntl(ChannelPage)
