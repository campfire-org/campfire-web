import { extendTheme, theme as baseTheme } from '@chakra-ui/react'

const theme = extendTheme({
  config: {
    initialColorMode: 'system',
    useSystemColorMode: true,
  },
  colors: {
    brand: baseTheme.colors.blue,
  },
})

export default theme
