import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Box, Container } from '@mui/material';
import TopNav from 'src/components/topNav';
import Hero from 'src/components/hero';
import Drawer from 'src/containers/drawer';
import LyraFinance from 'src/components/lyraFinance';

const Home = () => {
  const { address } = useAccount();

  return (
    <TopNav>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Hero />
          <LyraFinance address={address} />
        </Container>
      </Box>
      {address ? <Drawer address={address} /> : null}
    </TopNav>
  );
};

export default memo(Home);
