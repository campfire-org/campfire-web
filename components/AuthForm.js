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
import CryptoJS from 'crypto-js'
import axios from 'axios'
import Cookies from 'js-cookie'
import { withRouter } from 'next/router'

class AuthForm extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      username: '',
      password: '',
      confirmPassword: '',
      usernameIsInvalid: false,
      passwordIsInvalid: false,
      confirmPasswordIsInvalid: false,
      submitDisabled: true,
      submitButtonIsLoading: false,
    }
  }

  usernameIsInvalid(username) {
    const bool = username.match(/^[A-z0-9_-]{2,48}$/) === null
    this.setState({
      usernameIsInvalid: bool,
    })
    return bool
  }

  passwordIsInvalid(password) {
    const bool = password === ''
    this.setState({
      passwordIsInvalid: bool,
    })
    return bool
  }

  confirmPasswordIsInvalid(confirmPassword) {
    const bool = this.props.signUp
      ? confirmPassword === '' || this.state.password !== confirmPassword
      : false
    this.setState({
      confirmPasswordIsInvalid: bool,
    })
    return bool
  }

  async onSubmit() {
    const username = this.usernameIsInvalid(this.state.username)
    const password = this.passwordIsInvalid(this.state.password)
    const confirmPassword = this.confirmPasswordIsInvalid(
      this.state.confirmPassword,
    )

    if (!username && !password && !confirmPassword) {
      this.setState({ submitButtonIsLoading: true })
      if (this.props.signUp) {
        await this.signUp()
      }
      await this.signIn()
    }
  }

  async signUp() {
    const passwordSha256 = CryptoJS.enc.Base64.stringify(
      CryptoJS.SHA256(this.state.password),
    )
    await axios.post(
      '/api/user/sign-up',
      {},
      {
        headers: {
          username: this.state.username,
          'password-sha256': passwordSha256,
        },
      },
    )
  }

  async signIn() {
    const passwordSha256 = CryptoJS.enc.Base64.stringify(
      CryptoJS.SHA256(this.state.password),
    )
    const response = await axios.post(
      '/api/user/sign-in',
      {},
      {
        headers: {
          username: this.state.username,
          'password-sha256': passwordSha256,
        },
      },
    )

    Cookies.set('username', this.state.username)
    Cookies.set('token', response.data['token'])

    this.setState({ submitButtonIsLoading: false })

    await this.props.router.push('/')
    window?.location.reload()
  }

  render() {
    const { formatMessage } = this.props.intl

    return (
      <Stack spacing={6}>
        <Heading>
          {this.props.signUp ? (
            <FormattedMessage id="auth.signUp" />
          ) : (
            <FormattedMessage id="auth.signIn" />
          )}
        </Heading>
        {/* FIXME: Prevent users from signing up/in if they have already signed in */}
        <form
          onSubmit={(ev) => {
            ev.preventDefault()
            this.onSubmit()
          }}
        >
          <Stack spacing={4}>
            <FormControl>
              <FormLabel>
                <FormattedMessage id="auth.username" />
              </FormLabel>
              <Input
                type="text"
                placeholder={formatMessage({ id: 'auth.username' })}
                isInvalid={this.state.usernameIsInvalid}
                value={this.state.username}
                onChange={(ev) => {
                  this.setState({ username: ev.target.value })
                  this.usernameIsInvalid(ev.target.value)
                }}
              />
              {this.props.signUp ? (
                <FormHelperText>
                  <FormattedMessage id="auth.usernameRequirements" />
                </FormHelperText>
              ) : null}
            </FormControl>
            {/* TODO: Suggest users to set a secure password */}
            <FormControl>
              <FormLabel>
                <FormattedMessage id="auth.password" />
              </FormLabel>
              <Input
                type="password"
                placeholder={formatMessage({ id: 'auth.password' })}
                isInvalid={this.state.passwordIsInvalid}
                value={this.state.password}
                onChange={(ev) => {
                  this.setState({ password: ev.target.value })
                  this.passwordIsInvalid(ev.target.value)
                }}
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
                  isInvalid={this.state.confirmPasswordIsInvalid}
                  value={this.state.confirmPassword}
                  onChange={(ev) => {
                    this.setState({ confirmPassword: ev.target.value })
                    this.confirmPasswordIsInvalid(ev.target.value)
                  }}
                />
              </FormControl>
            ) : null}
            <Button
              colorScheme="brand"
              type="submit"
              isLoading={this.state.submitButtonIsLoading}
            >
              {this.props.signUp ? (
                <FormattedMessage id="auth.signUp" />
              ) : (
                <FormattedMessage id="auth.signIn" />
              )}
            </Button>
          </Stack>
        </form>
      </Stack>
    )
  }
}

export default injectIntl(withRouter(AuthForm))
