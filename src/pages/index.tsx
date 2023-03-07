import { memo } from 'react';
import { useAccount } from 'wagmi';
import { Box, Container } from '@mui/material';
import TopNav from 'src/components/top-nav';
import Hero from 'src/components/hero';
import Drawer from 'src/scrap/drawer';
import LyraFinance from 'src/containers/lyraFinance';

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
      <Drawer />
    </TopNav>
  );
};

export default memo(Home);
