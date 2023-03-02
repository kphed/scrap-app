import Image from 'next/image';
import Link from 'next/link';
import { Button, Typography, Unstable_Grid2 as Grid } from '@mui/material';
import lyraFinance from 'public/logos/lyra-finance.png';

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
        Lyra Finance
      </Typography>
      <Typography
        color="neutral.500"
        sx={{ mt: 2 }}
        variant="body1"
      >
        A decentralized options exchange native to Ethereum L2.
      </Typography>
      <Button
        color="primary"
        component={Link}
        href="https://www.lyra.finance/"
        size="large"
        sx={{ mt: 3 }}
        variant="outlined"
        target="_blank"
        rel="noreferrer noopener"
      >
        Learn More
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
        src={lyraFinance}
        height={200}
        width={200}
        alt="Lyra Finance logo"
        priority
      />
    </Grid>
  </Grid>
);

export default Hero;
