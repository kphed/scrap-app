import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Container,
  Link,
  Stack,
  SvgIcon,
  Typography,
  Unstable_Grid2 as Grid,
  Card,
  CardContent,
  Avatar,
  Divider,
} from '@mui/material';
import { formatDistanceStrict } from 'date-fns';
import { Layout as DashboardLayout } from 'layouts/dashboard';
import { paths } from 'src/paths';
import lyraFinance from 'protocols/logos/lyra-finance.png';
import bot from 'protocols/logos/bot.svg';
import SafeIcon from '@untitled-ui/icons-react/build/esm/Heart';
import BarChartSquare02Icon from 'icons/untitled-ui/duocolor/bar-chart-square-02';
import AnnotationCheck from '@untitled-ui/icons-react/build/esm/ShieldZap';

const apps = [
  {
    id: 'ROB-VAU-LYR-001',
    name: 'ROBO VAULT',
    description:
      'Supercharges your staking yield by automatically claiming your staking rewards.',
    icon: '/protocols/logos/bot.svg',
    isAudited: false,
    apy: 4.5,
    deposits: '52.5K',
    options: [
      {
        title: 'Audit Status',
        subtitle: 'Pending',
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
            <AnnotationCheck />
          </SvgIcon>
        ),
        currency: '$',
        id: '560a3dfd48c1602f4ff5d6aca',
        isRemote: true,
        publishedAt: 1676565504343,
        salaryMax: '75k',
        salaryMin: '55k',
      },
      {
        title: 'Reward APY',
        subtitle: '4.5%',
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
        currency: '$',
        id: '560a3dfd48c1602f4ff5d6acb',
        isRemote: true,
        publishedAt: 1676565504343,
        salaryMax: '75k',
        salaryMin: '55k',
      },
      {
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
            <SafeIcon />
          </SvgIcon>
        ),
        currency: '$',
        id: '560a3dfd48c1602f4ff5d6acc',
        isRemote: true,
        publishedAt: 1676565504343,
        salaryMax: '75k',
        salaryMin: '55k',
      },
    ],
  },
];

const ScrapAppOptions = (props) => {
  const { options = [], ...other } = props;

  return (
    <Card
      variant="outlined"
      style={{ borderRadius: 8 }}
      {...other}
    >
      <Stack divider={<Divider />}>
        {options.map((option) => {
          const publishedAt = formatDistanceStrict(
            option.publishedAt,
            new Date(),
            { addSuffix: true }
          );

          return (
            <Stack
              alignItems="center"
              direction="row"
              flexWrap="wrap"
              justifyContent="space-between"
              key={option.id}
              sx={{
                height: '67.5px',
                px: 2,
                py: 1.5,
              }}
            >
              <div>
                <Stack
                  alignItems="center"
                  direction="row"
                  spacing={2}
                >
                  {option.icon}
                  <Typography variant="subtitle1">
                    {option.title.toUpperCase()}
                  </Typography>
                </Stack>
              </div>
              <Stack
                alignItems="center"
                direction="row"
                spacing={2}
              >
                <Typography
                  color="text.secondary"
                  variant="subtitle1"
                >
                  {option.subtitle.toUpperCase()}
                </Typography>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
};

const ScrapApp = (props) => {
  const { app, ...other } = props;

  return (
    <Card {...other}>
      <CardContent>
        <Stack
          alignItems="flex-start"
          spacing={2}
          direction={{
            xs: 'column',
            sm: 'row',
          }}
        >
          <Avatar
            component={NextLink}
            href={paths.dashboard.jobs.companies.details}
            variant="rounded"
            sx={{ bgcolor: 'primary.main' }}
          >
            <Image
              src={app.icon}
              height={30}
              width={30}
              alt="Robo Vault icon"
            />
          </Avatar>
          <div>
            <Link
              color="text.primary"
              component={NextLink}
              href={paths.dashboard.jobs.companies.details}
              variant="h6"
            >
              {app.name}
            </Link>
            <Typography variant="body2">{app.description}</Typography>
            {/* <Stack
              alignItems="center"
              direction="row"
              flexWrap="wrap"
              spacing={3}
              sx={{ mt: 1 }}
            >
              <Stack
                alignItems="center"
                direction="row"
                spacing={0.5}
              >
                <SvgIcon
                  sx={{
                    color: 'background.paper',
                    '& path': {
                      fill: (theme) => theme.palette.success.main,
                      fillOpacity: app.isAudited ? 1 : 0.5,
                    },
                  }}
                >
                  {app.isAudited ? <AnnotationCheck /> : <AnnotationDots />}
                </SvgIcon>
                <Typography
                  noWrap
                  variant="overline"
                >
                  {app.isAudited ? 'Audit Complete' : 'Audit Pending'}
                </Typography>
              </Stack>
              <Stack
                alignItems="center"
                spacing={1}
                direction="row"
              >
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
                <Typography
                  noWrap
                  variant="overline"
                >
                  {app.apy}% APY
                </Typography>
              </Stack>
              <Stack
                alignItems="center"
                spacing={1}
                direction="row"
              >
                <SvgIcon
                  sx={{
                    color: 'background.paper',
                    '& path': {
                      fill: (theme) => theme.palette.success.main,
                      fillOpacity: 1,
                    },
                  }}
                >
                  <SafeIcon />
                </SvgIcon>
                <Typography
                  noWrap
                  variant="overline"
                >
                  {app.deposits} DEPOSITS
                </Typography>
              </Stack>
            </Stack> */}
          </div>
        </Stack>
        <Box sx={{ mt: 3 }}>
          <ScrapAppOptions options={app.options} />
        </Box>
      </CardContent>
    </Card>
  );
};

const Page = () => {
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
                <ScrapApp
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

Page.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default Page;
