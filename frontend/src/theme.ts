import { extendTheme } from '@chakra-ui/react';

export default extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  styles: {
    global: {
      'html, body, #root': {
        height: '100%',
        width: '100%',
        margin: 0,
        padding: 0,
      },
    },
  },
});
