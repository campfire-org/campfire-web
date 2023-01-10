import React from 'react'
import { Center, Container } from '@chakra-ui/react'

import AuthForm from '../components/AuthForm'

function SignUpPage() {
  return (
    <Center>
      <Container width="lg" paddingX={2}>
        <AuthForm signUp />
      </Container>
    </Center>
  )
}

export default SignUpPage
