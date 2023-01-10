import React from 'react'
import {
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  Heading,
} from '@chakra-ui/react'

export default class AuthForm extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      username: '',
      password: '',
      confirmPassword: '',
    }
  }
  render() {
    return (
      <Stack spacing={4}>
        <Heading>{this.props.signUp ? 'Sign Up' : 'Sign In'}</Heading>
        <FormControl>
          <FormLabel>Username</FormLabel>
          <Input
            type="text"
            placeholder="Username"
            isInvalid={this.state.username.match(/^[A-z0-9_-]{2,48}$/) === null}
            value={this.state.username}
            onChange={(ev) => this.setState({ username: ev.target.value })}
          />
        </FormControl>
        <FormControl>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            placeholder="Password"
            value={this.state.password}
            onChange={(ev) => this.setState({ password: ev.target.value })}
          />
        </FormControl>
        {this.props.signUp ? (
          <FormControl>
            <FormLabel>Confirm Password</FormLabel>
            <Input
              type="password"
              placeholder="Confirm Password"
              value={this.state.confirmPassword}
              onChange={(ev) =>
                this.setState({ confirmPassword: ev.target.value })
              }
            />
          </FormControl>
        ) : null}
        <Button colorScheme="brand">
          {this.props.signUp ? 'Sign Up' : 'Sign In'}
        </Button>
      </Stack>
    )
  }
}
