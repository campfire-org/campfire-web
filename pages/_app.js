import { useRouter } from 'next/router'
import { ChakraProvider } from '@chakra-ui/react'
import { IntlProvider } from 'react-intl'

import lang from '../lang'
import NavBar from '../components/NavBar'
import theme from '../theme'

export default function App({ Component, pageProps }) {
  const router = useRouter()

  return (
    <IntlProvider messages={lang[router.locale]} locale={router.locale}>
      <ChakraProvider theme={theme}>
        <NavBar />
        <Component {...pageProps} />
      </ChakraProvider>
    </IntlProvider>
  )
}
