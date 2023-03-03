import { memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LightningIcon from '@untitled-ui/icons-react/build/esm/Lightning02';
import {
  Box,
  Button,
  Container,
  Stack,
  SvgIcon,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';

const Home = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'top center',
        backgroundImage: 'url("/images/gradient-bg.svg")',
        pt: '120px',
      }}
    >
      <Container maxWidth="lg">
        <Box maxWidth="sm">
          <Typography
            variant="h1"
            sx={{ mb: 2 }}
          >
            Supercharge Your Favorite DeFi Apps
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              fontSize: 20,
              fontWeight: 500,
            }}
          >
            Wrap injects your DeFi tokens with new utility; getting you higher
            reward rates, liquidity for staked tokens, and more.
          </Typography>
          <Stack
            alignItems="center"
            direction="row"
            spacing={2}
            style={{ marginTop: 20 }}
          >
            <Button
              component={Link}
              href=""
              startIcon={
                <SvgIcon fontSize="small">
                  <LightningIcon />
                </SvgIcon>
              }
              sx={{
                backgroundColor: 'primary.main',
                color: 'neutral.50',
                '&:hover': {
                  color: 'neutral.900',
                },
              }}
              variant="contained"
            >
              Use Wrap
            </Button>
          </Stack>
        </Box>
        <Box
          sx={{
            pt: '120px',
            position: 'relative',
          }}
        >
          <Box
            sx={{
              overflow: 'hidden',
              width: '90%',
              fontSize: 0,
              mt: -2,
              mx: -2,
              pt: 2,
              px: 2,
              '& img': {
                borderTopLeftRadius: (theme) => theme.shape.borderRadius * 2.5,
                borderTopRightRadius: (theme) => theme.shape.borderRadius * 2.5,
                boxShadow: 16,
                width: '100%',
              },
            }}
          >
            <Image
              src={
                theme.palette.mode === 'dark'
                  ? '/images/home-thumbnail-dark.png'
                  : '/images/home-thumbnail-light.png'
              }
              alt="Thumbnail"
            />
          </Box>
          <Box
            sx={{
              maxHeight: '100%',
              maxWidth: '100%',
              overflow: 'hidden',
              position: 'absolute',
              right: 0,
              top: 40,
              '& > div': {
                height: 460,
                width: 560,
              },
            }}
          >
            {/* <HomeCodeSamples /> */}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default memo(Home);
