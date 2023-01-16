import {
  Container,
  Heading,
  FormControl,
  FormLabel,
  Input,
  Stack,
  StackDivider,
} from '@chakra-ui/react'
import { FormattedMessage, injectIntl } from 'react-intl'

function SettingsPage({ intl }) {
  return (
    <Container maxWidth="container.md" paddingY={8}>
      <Stack divider={<StackDivider />} spacing={6}>
        <Heading>
          <FormattedMessage id="settings" />
        </Heading>
        <FormControl>
          <FormLabel>
            <FormattedMessage id="displayName" />
          </FormLabel>
          <Input
            type="text"
            placeholder={intl.formatMessage({ id: 'displayName' })}
          />
        </FormControl>
      </Stack>
    </Container>
  )
}

export default injectIntl(SettingsPage)
