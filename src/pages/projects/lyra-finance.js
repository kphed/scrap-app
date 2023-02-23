import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useAccount, useBalance } from 'wagmi';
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
import AnnotationCheckIcon from '@untitled-ui/icons-react/build/esm/ShieldZap';
import BarChartSquare02Icon from '@untitled-ui/icons-react/build/esm/BankNote01';
import HeartIcon from '@untitled-ui/icons-react/build/esm/Heart';
import LiquidityProviderIcon from '@untitled-ui/icons-react/build/esm/CoinsHand';
import PoolTokensIcon from '@untitled-ui/icons-react/build/esm/Contrast01';
import ExchangeRateIcon from '@untitled-ui/icons-react/build/esm/CoinsSwap02';
import AppCard from 'src/scrap/components/card/app-card';
import PoolCard from 'src/scrap/components/card/pool-card';
import Drawer from 'src/scrap/components/drawer';
import lyraFinance from 'public/defi/lyra-finance.png';
import contracts from 'src/scrap/contracts';
import { callStaticExchangeLyraForWsLyra } from 'src/scrap/data/drawer.js';

const { INIT_LYRA_FINANCE, LYRA_FINANCE } = contracts;

INIT_LYRA_FINANCE();

const { LYRA_TOKEN, STK_LYRA_TOKEN, VAULT, WS_LYRA_POOL } = LYRA_FINANCE;

const formatBalance = (balance) => {
  return new BigNumber(balance.toString()).dividedBy('1e18').toFormat(0);
};

const LyraFinance = () => {
  const [exchangeRate, setExchangeRate] = useState(0);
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

  useEffect(() => {
    if (address) {
      callStaticExchangeLyraForWsLyra(1e18, address).then((data) =>
        setExchangeRate(
          new BigNumber(data.toString()).dividedBy('1e18').toFixed(2)
        )
      );
    }
  }, [address]);

  const apps = [
    {
      id: 'ROB-VAU-LYR-001',
      title: 'ROBO VAULT',
      description:
        'Deposit stkLYRA or LYRA into the Robo Vault for wsLYRA, which automatically maximizes your rewards.',
      icon: '/icons/robo.svg',
      iconColor: 'success.main',
      iconHeight: 27.5,
      iconWidth: 27.5,
      options: [
        {
          id: '560a3dfd48c1602f4ff5d6aca',
          title: 'Audit Status',
          subtitle: 'In-Progress',
          icon: <AnnotationCheckIcon />,
        },
        {
          id: '560a3dfd48c1602f4ff5d6acb',
          title: 'Reward Rate',
          subtitle: '4.5% APY',
          icon: <BarChartSquare02Icon />,
        },
        {
          id: '560a3dfd48c1602f4ff5d6acc',
          title: 'Total Deposits',
          subtitle: `${
            vaultBalance ? formatBalance(vaultBalance.value.toString()) : '0'
          } stkLYRA`,
          icon: <HeartIcon />,
        },
      ],
    },
    {
      id: 'STA-LIQ-LYR-001',
      title: 'STAKED LIQUIDITY',
      description:
        'Instantly exchange your wsLYRA for LYRA without waiting the 14-day stkLYRA unstaking period.',
      icon: '/icons/drop.svg',
      iconColor: 'primary.main',
      iconHeight: 22.5,
      iconWidth: 22.5,
      link: 'https://curve.fi/#/ethereum/pools/factory-crypto-211/swap',
      options: [
        {
          id: '560a3dfd48c1602f4ff5d6aca',
          title: 'Platform',
          subtitle: 'Curve Finance',
          icon: <LiquidityProviderIcon />,
        },
        {
          id: '560a3dfd48c1602f4ff5d6acb',
          title: 'Pool Tokens',
          subtitle: `${
            poolLyraBalance
              ? formatBalance(poolLyraBalance.value.toString())
              : '0'
          } LYRA / ${
            poolWsLyraBalance
              ? formatBalance(poolWsLyraBalance.value.toString())
              : '0'
          } wsLYRA`,
          icon: <PoolTokensIcon />,
        },
        {
          id: '560a3dfd48c1602f4ff5d6acc',
          title: 'Exchange Rate',
          subtitle: `1 LYRA <=> ${exchangeRate} wsLYRA`,
          icon: <ExchangeRateIcon />,
        },
      ],
    },
  ];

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
                href="https://lyra.finance"
                target="_blank"
                rel="noopener noreferrer"
                size="large"
                sx={{ mt: 3 }}
                variant="outlined"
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
          <Stack
            spacing={4}
            sx={{ mt: 4 }}
          >
            <AppCard
              app={apps[0]}
              appActions={[
                {
                  action: () =>
                    dispatch(
                      drawerSlice.actions.setDrawer({
                        project: 'lyraFinance',
                        app: 'roboVault',
                        action: 'deposit',
                      })
                    ),
                  text: 'Deposit',
                  color: 'primary',
                  variant: 'contained',
                  disabled: !address,
                },
                {
                  action: () =>
                    dispatch(
                      drawerSlice.actions.setDrawer({
                        project: 'lyraFinance',
                        app: 'roboVault',
                        action: 'redeem',
                      })
                    ),
                  text: 'Redeem',
                  color: 'primary',
                  variant: 'outlined',
                  disabled: !address,
                },
              ]}
            />
            <PoolCard app={apps[1]} />
          </Stack>
        </Container>
      </Box>
      <Drawer />
    </>
  );
};

LyraFinance.getLayout = (page) => <Layout>{page}</Layout>;

export default LyraFinance;
