import { memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button, Typography, Unstable_Grid2 as Grid } from '@mui/material';

const Hero = () => (
  <Grid
    alignItems="center"
    container
    sx={{
      backgroundColor: 'neutral.900',
      borderRadius: 1,
      color: 'common.white',
      px: 4,
      py: 8,
    }}
  >
    <Grid
      xs={12}
      sm={7}
    >
      <Typography
        color="inherit"
        variant="h3"
      >
        Wrap BETA
      </Typography>
      <Typography
        color="neutral.500"
        sx={{ mt: 2, color: '#A0AEC0', fontSize: '18px' }}
        variant="body1"
      >
        Boosted rewards and instant liquidity for your staked DeFi tokens.
      </Typography>
      <Typography
        color="neutral.500"
        sx={{ mt: 2, color: '#A0AEC0', fontSize: '18px' }}
        variant="body1"
      >
        Zero deposit fees. Zero withdrawal fees.
      </Typography>
      <Button
        startIcon={
          <Image
            src="/logos/twitter.png"
            height={16}
            width={16}
            alt="Twitter icon"
          />
        }
        color="primary"
        component={Link}
        href="https://twitter.com/ppmoon69"
        size="large"
        sx={{ mt: 3 }}
        variant="outlined"
        target="_blank"
        rel="noreferrer noopener"
      >
        Follow Us
      </Button>
    </Grid>
    <Grid
      sm={5}
      sx={{
        display: {
          xs: 'none',
          sm: 'flex',
        },
        justifyContent: 'center',
      }}
    >
      <Image
        src="/logos/logo-white.png"
        height={200}
        width={200}
        alt="Lyra Finance logo"
        priority
      />
    </Grid>
  </Grid>
);

export default memo(Hero);
