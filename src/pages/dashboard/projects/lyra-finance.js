import { useDispatch } from 'react-redux';
import { useAccount, useBalance, useContractRead } from 'wagmi';
import Image from 'next/image';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
  Unstable_Grid2 as Grid,
} from '@mui/material';
import { BigNumber } from 'bignumber.js';
import drawerSlice from 'src/scrap/store/reducers/drawer';
import { Layout } from 'layouts/dashboard';
import RoboVaultAppCard from 'src/scrap/components/projects/lyra-finance/robo-vault-app-card';
import StakedLiquidityAppCard from 'src/scrap/components/projects/lyra-finance/staked-liquidity-app-card';
import Drawer from 'src/scrap/components/drawer';
import lyraFinance from 'public/defi/lyra-finance.png';
import contracts from 'src/scrap/contracts';

const { INIT_LYRA_FINANCE, LYRA_FINANCE } = contracts;

INIT_LYRA_FINANCE();

const { LYRA_TOKEN, STK_LYRA_TOKEN, VAULT, WS_LYRA_POOL } = LYRA_FINANCE;

const formatBalance = (balance) =>
  new BigNumber(balance.toString()).dividedBy('1e18').toFormat(0);

const formatDecimal = (value) =>
  new BigNumber(value.toString()).dividedBy('1e18').toFixed(6);

const setDrawerParams = {
  deposit: {
    project: 'lyraFinance',
    app: 'roboVault',
    action: 'deposit',
  },
  redeem: {
    project: 'lyraFinance',
    app: 'roboVault',
    action: 'redeem',
  },
};

const LyraFinance = () => {
  const dispatch = useDispatch();
  const { address } = useAccount();
  const { data: vaultBalance } = useBalance({
    address: VAULT.ADDRESS,
    token: STK_LYRA_TOKEN.ADDRESS,
  });
  const { data: poolLyraBalance } = useBalance({
    address: WS_LYRA_POOL.ADDRESS,
    token: LYRA_TOKEN.ADDRESS,
  });
  const { data: poolWsLyraBalance } = useBalance({
    address: WS_LYRA_POOL.ADDRESS,
    token: VAULT.ADDRESS,
  });
  const { data: lyraToWsLyraExchangeRate } = useContractRead({
    address: WS_LYRA_POOL.ADDRESS,
    abi: WS_LYRA_POOL.ABI,
    functionName: 'get_dy',
    args: [0, 1, '1000000000000000000'],
  });

  const depositOnClick = () =>
    dispatch(drawerSlice.actions.setDrawer(setDrawerParams.deposit));
  const redeemOnClick = () =>
    dispatch(drawerSlice.actions.setDrawer(setDrawerParams.deposit));

  return (
    <>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8,
        }}
      >
        <Container maxWidth="lg">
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
                component={NextLink}
                href=""
                size="large"
                sx={{ mt: 3 }}
                variant="outlined"
              >
                Get LYRA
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
          <Stack
            spacing={4}
            sx={{ mt: 4 }}
          >
            <RoboVaultAppCard
              address={address}
              rewardRate={0}
              totalDeposits={formatBalance(vaultBalance.value)}
              depositOnClick={depositOnClick}
              redeemOnClick={redeemOnClick}
            />
            <StakedLiquidityAppCard
              poolLyraBalance={formatBalance(poolLyraBalance.value)}
              poolWsLyraBalance={formatBalance(poolWsLyraBalance.value)}
              lyraToWsLyraExchangeRate={formatDecimal(lyraToWsLyraExchangeRate)}
            />
          </Stack>
        </Container>
      </Box>
      <Drawer />
    </>
  );
};

LyraFinance.getLayout = (page) => <Layout>{page}</Layout>;

export default LyraFinance;
