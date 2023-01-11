import React from 'react'
import { Center, Container } from '@chakra-ui/react'

import AuthForm from '../components/AuthForm'

function SignUpPage() {
  return (
    <Center>
      <Container width="lg" paddingX={4} paddingY={8}>
        <AuthForm signUp />
      </Container>
    </Center>
  )
}

export default SignUpPage
