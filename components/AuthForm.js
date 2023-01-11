import React from 'react'
import {
  FormControl,
  FormLabel,
  Input,
  Stack,
  Button,
  Heading,
  FormHelperText,
} from '@chakra-ui/react'
import { FormattedMessage, injectIntl } from 'react-intl'

class AuthForm extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      username: '',
      password: '',
      confirmPassword: '',
    }
  }
  render() {
    const { formatMessage } = this.props.intl

    return (
      <Stack spacing={4}>
        <Heading>
          {this.props.signUp ? (
            <FormattedMessage id="auth.signUp" />
          ) : (
            <FormattedMessage id="auth.signIn" />
          )}
        </Heading>
        <FormControl>
          <FormLabel>
            <FormattedMessage id="auth.username" />
          </FormLabel>
          <Input
            type="text"
            placeholder={formatMessage({ id: 'auth.username' })}
            isInvalid={this.state.username.match(/^[A-z0-9_-]{2,48}$/) === null}
            value={this.state.username}
            onChange={(ev) => this.setState({ username: ev.target.value })}
          />
          {this.props.signUp ? (
            <FormHelperText>
              <FormattedMessage id="auth.usernameRequirements" />
            </FormHelperText>
          ) : null}
        </FormControl>
        <FormControl>
          <FormLabel>
            <FormattedMessage id="auth.password" />
          </FormLabel>
          <Input
            type="password"
            placeholder={formatMessage({ id: 'auth.password' })}
            value={this.state.password}
            onChange={(ev) => this.setState({ password: ev.target.value })}
          />
          {this.props.signUp ? (
            <FormHelperText>
              <FormattedMessage id="auth.passwordRequirements" />
            </FormHelperText>
          ) : null}
        </FormControl>
        {this.props.signUp ? (
          <FormControl>
            <FormLabel>
              <FormattedMessage id="auth.confirmPassword" />
            </FormLabel>
            <Input
              type="password"
              placeholder={formatMessage({ id: 'auth.confirmPassword' })}
              isInvalid={this.state.password !== this.state.confirmPassword}
              value={this.state.confirmPassword}
              onChange={(ev) =>
                this.setState({ confirmPassword: ev.target.value })
              }
            />
          </FormControl>
        ) : null}
        <Button colorScheme="brand">
          {this.props.signUp ? (
            <FormattedMessage id="auth.signUp" />
          ) : (
            <FormattedMessage id="auth.signIn" />
          )}
        </Button>
      </Stack>
    )
  }
}

export default injectIntl(AuthForm)
