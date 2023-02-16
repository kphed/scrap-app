import Image from 'next/image';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
  SvgIcon,
  Unstable_Grid2 as Grid,
} from '@mui/material';
import AnnotationCheckIcon from '@untitled-ui/icons-react/build/esm/ShieldZap';
import BarChartSquare02Icon from '@untitled-ui/icons-react/build/esm/BankNote01';
import HeartIcon from '@untitled-ui/icons-react/build/esm/Heart';
import { Layout as DashboardLayout } from 'layouts/dashboard';
import lyraFinance from 'protocols/logos/lyra-finance.png';
import AppCard from 'scrap/app-card';

const apps = [
  {
    id: 'ROB-VAU-LYR-001',
    name: 'ROBO VAULT',
    description:
      'Supercharges your stkLYRA yield by increasing your reward production rate and saving you gas.',
    icon: '/protocols/logos/bot.svg',
    isAudited: false,
    apy: 4.5,
    deposits: '52.5K',
    options: [
      {
        id: '560a3dfd48c1602f4ff5d6aca',
        title: 'Audit Status',
        subtitle: 'In-Progress',
        icon: (
          <SvgIcon
            sx={{
              color: 'background.paper',
              '& path': {
                fill: (theme) => theme.palette.success.main,
                fillOpacity: 1,
              },
            }}
          >
            <AnnotationCheckIcon />
          </SvgIcon>
        ),
      },
      {
        id: '560a3dfd48c1602f4ff5d6acb',
        title: 'Reward Rate',
        subtitle: '4.5% APY',
        icon: (
          <SvgIcon
            sx={{
              color: 'background.paper',
              '& path': {
                fill: (theme) => theme.palette.success.main,
                fillOpacity: 1,
              },
            }}
          >
            <BarChartSquare02Icon />
          </SvgIcon>
        ),
      },
      {
        id: '560a3dfd48c1602f4ff5d6acc',
        title: 'Total Deposits',
        subtitle: '52,658 stkLYRA',
        icon: (
          <SvgIcon
            sx={{
              color: 'background.paper',
              '& path': {
                fill: (theme) => theme.palette.success.main,
                fillOpacity: 1,
              },
            }}
          >
            <HeartIcon />
          </SvgIcon>
        ),
      },
    ],
  },
];

const LyraFinance = () => {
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
                A decentralized exchange native to layer-2 Ethereum.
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
            {/* <JobListSearch /> */}
            {apps.map((app) => {
              return (
                <AppCard
                  key={app.id}
                  app={app}
                />
              );
            })}
          </Stack>
        </Container>
      </Box>
    </>
  );
};

LyraFinance.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default LyraFinance;
