import { memo, ReactNode } from 'react';
import { Box, IconButton, Stack, SvgIcon } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { useSettings } from 'src/hooks/use-settings';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import SunIcon from '@untitled-ui/icons-react/build/esm/Sun';
import Moon01Icon from '@untitled-ui/icons-react/build/esm/Moon01';

const TOP_NAV_HEIGHT = 64;
const SIDE_NAV_WIDTH = 280;

const TopNav = ({ children }: { children: ReactNode }) => {
  const { paletteMode, handleUpdate } = useSettings();
  const togglePaletteMode = () => {
    if (!handleUpdate) {
      return;
    }

    handleUpdate({
      paletteMode: paletteMode === 'dark' ? 'light' : 'dark',
    });
  };

  return (
    <>
      <Box
        component="header"
        sx={{
          backdropFilter: 'blur(6px)',
          backgroundColor: (theme) =>
            alpha(theme.palette.background.default, 0.8),
          position: 'sticky',
          left: {
            lg: `${SIDE_NAV_WIDTH}px`,
          },
          top: 0,
          width: {
            lg: `calc(100% - ${SIDE_NAV_WIDTH}px)`,
          },
          zIndex: (theme) => theme.zIndex.appBar,
        }}
      >
        <Stack
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          spacing={2}
          sx={{
            minHeight: TOP_NAV_HEIGHT,
            px: 2,
          }}
        >
          <Stack
            alignItems="center"
            direction="row"
            spacing={2}
          ></Stack>
          <Stack
            direction="row"
            spacing={2}
          >
            <ConnectButton />
            <IconButton
              onClick={togglePaletteMode}
              sx={{ border: '2px solid', borderColor: '#757575' }}
            >
              <SvgIcon
                fontSize="small"
                sx={{
                  color: '#757575',
                  '& path': {
                    fill: 'transparent',
                    fillOpacity: 1,
                  },
                }}
              >
                {paletteMode === 'dark' ? <SunIcon /> : <Moon01Icon />}
              </SvgIcon>
            </IconButton>
          </Stack>
        </Stack>
      </Box>
      {children}
    </>
  );
};

export default memo(TopNav);
