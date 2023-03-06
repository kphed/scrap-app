import { memo } from 'react';
import Image from 'next/image';
import { Box } from '@mui/material';

const SplashScreen = () => (
  <Box
    sx={{
      alignItems: 'center',
      backgroundColor: 'background.paper',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      justifyContent: 'center',
      left: 0,
      p: 3,
      position: 'fixed',
      top: 0,
      width: '100vw',
      zIndex: 1400,
    }}
  >
    <Box
      sx={{
        display: 'inline-flex',
        height: 96,
        width: 96,
      }}
    >
      <Image
        src="/logos/logo-white.png"
        height={96}
        width={96}
        alt="Wrap logo"
      />
    </Box>
  </Box>
);

export default memo(SplashScreen);
