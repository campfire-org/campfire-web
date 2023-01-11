import React from 'react'
import { Container } from '@chakra-ui/react'

import AuthForm from '../components/AuthForm'

function SignUpPage() {
  return (
    <Container paddingY={8}>
      <AuthForm signUp />
    </Container>
  )
}

export default SignUpPage
