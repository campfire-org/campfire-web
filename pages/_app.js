import { ChakraProvider } from '@chakra-ui/react'

import NavBar from '../components/NavBar'
import theme from '../theme'

export default function App({ Component, pageProps }) {
  return (
    <ChakraProvider theme={theme}>
      <NavBar />
      <Component {...pageProps} />
    </ChakraProvider>
  )
}
