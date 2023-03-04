import { memo } from 'react';
import { useDispatch } from 'react-redux';
import { useAccount, useBalance, useContractRead } from 'wagmi';
import { BigNumber } from 'bignumber.js';
import { Box, Container, Stack } from '@mui/material';
import drawerSlice from 'src/store/reducers/drawer';
import Layout from 'src/layouts/dashboard';
import Hero from 'src/scrap/projects/lyra-finance/hero';
import RoboVaultAppCard from 'src/scrap/projects/lyra-finance/robo-vault-app-card';
import StakedLiquidityAppCard from 'src/scrap/projects/lyra-finance/staked-liquidity-app-card';
import Drawer from 'src/scrap/drawer';
import contracts from 'src/contracts';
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
    watch: true,
    cacheTime: 10_000,
  });
  const { data: poolLyraBalance } = useBalance({
    address: WS_LYRA_POOL.ADDRESS,
    token: LYRA_TOKEN.ADDRESS,
    watch: true,
    cacheTime: 10_000,
  });
  const { data: poolWsLyraBalance } = useBalance({
    address: WS_LYRA_POOL.ADDRESS,
    token: VAULT.ADDRESS,
    watch: true,
    cacheTime: 10_000,
  });
  const { data: lyraToWsLyraExchangeRate } = useContractRead({
    address: WS_LYRA_POOL.ADDRESS,
    abi: WS_LYRA_POOL.ABI,
    functionName: 'get_dy',
    args: [0, 1, '1000000000000000000'],
    watch: true,
    cacheTime: 10_000,
  });

  const depositOnClick = () =>
    dispatch(drawerSlice.actions.setDrawer(setDrawerParams.deposit));
  const redeemOnClick = () =>
    dispatch(drawerSlice.actions.setDrawer(setDrawerParams.redeem));

  return (
    <Layout>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Hero />
          <Stack
            spacing={4}
            sx={{ mt: 4 }}
          >
            <RoboVaultAppCard
              address={address}
              rewardRate={0}
              totalDeposits={
                vaultBalance ? formatBalance(vaultBalance.value) : '0'
              }
              depositOnClick={depositOnClick}
              redeemOnClick={redeemOnClick}
            />
            <StakedLiquidityAppCard
              poolLyraBalance={
                poolLyraBalance ? formatBalance(poolLyraBalance.value) : '0'
              }
              poolWsLyraBalance={
                poolWsLyraBalance ? formatBalance(poolWsLyraBalance.value) : '0'
              }
              lyraToWsLyraExchangeRate={
                lyraToWsLyraExchangeRate
                  ? formatDecimal(lyraToWsLyraExchangeRate)
                  : '0'
              }
            />
          </Stack>
        </Container>
      </Box>
      <Drawer />
    </Layout>
  );
};

export default memo(LyraFinance);
