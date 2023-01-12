import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { Container, Heading, Stack, Avatar } from '@chakra-ui/react'
import axios from 'axios'

function Profile() {
  const router = useRouter()
  const { username } = router.query
  const [displayName, setDisplayName] = useState(null)

  useEffect(() => {
    ;(async () => {
      if (typeof username === 'string') {
        const response = await axios.post(
          '/api/profile/get',
          {},
          {
            headers: {
              username: username,
            },
          },
        )
        setDisplayName(response.data.displayName)
      }
    })()
  }, [username])

  return (
    <Container paddingY={8}>
      <Stack>
        <Avatar size="2xl" name={displayName} marginBottom={2} />
        {displayName ? <Heading>{displayName}</Heading> : null}
        <Heading fontWeight={100} size="md">
          @{username}
        </Heading>
      </Stack>
    </Container>
  )
}

export default Profile
