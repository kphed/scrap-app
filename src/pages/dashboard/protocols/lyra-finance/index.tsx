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
import { usePageView } from 'hooks/use-page-view';
import { Layout as DashboardLayout } from 'layouts/dashboard';
import { getInitials } from 'utils/get-initials';
import { paths } from 'src/paths';
import lyraFinance from 'protocols/logos/lyra-finance.png';
import Users01Icon from '@untitled-ui/icons-react/build/esm/Users01';
import Star01Icon from '@untitled-ui/icons-react/build/esm/Star01';
// import Pending01 from '@untitled-ui/icons-react/build/esm/Pen';
import AnnotationCheck from '@untitled-ui/icons-react/build/esm/AnnotationCheck';
import AnnotationDots from '@untitled-ui/icons-react/build/esm/AnnotationDots';

const CompanyJobs = (props) => {
  const { jobs = [], ...other } = props;

  return (
    <Card
      variant="outlined"
      style={{ borderRadius: 1 }}
      {...other}
    >
      <Stack divider={<Divider />}>
        {jobs.map((job) => {
          const location = job.isRemote
            ? 'Remote possible'
            : `(${job.country}, ${job.city})`;
          const publishedAt = formatDistanceStrict(
            job.publishedAt,
            new Date(),
            { addSuffix: true }
          );
          const salary = `${job.currency}${job.salaryMin} - ${job.currency}${job.salaryMax}`;

          return (
            <Stack
              alignItems="center"
              direction="row"
              flexWrap="wrap"
              justifyContent="space-between"
              key={job.id}
              sx={{
                px: 2,
                py: 1.5,
              }}
            >
              <div>
                <Typography variant="subtitle1">{job.title}</Typography>
                <Typography
                  color="text.secondary"
                  variant="caption"
                >
                  {location} • {salary}
                </Typography>
              </div>
              <Stack
                alignItems="center"
                direction="row"
                spacing={2}
              >
                <Typography
                  color="text.secondary"
                  variant="caption"
                >
                  {publishedAt}
                </Typography>
                <Button size="small">Apply</Button>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
};

const CompanyCard = (props) => {
  const { company, ...other } = props;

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
            src={company.logo}
            variant="rounded"
          >
            {getInitials(company.name)}
          </Avatar>
          <div>
            <Link
              color="text.primary"
              component={NextLink}
              href={paths.dashboard.jobs.companies.details}
              variant="h6"
            >
              {company.name}
            </Link>
            <Typography variant="body2">{company.shortDescription}</Typography>
            <Stack
              alignItems="center"
              direction="row"
              flexWrap="wrap"
              spacing={3}
              sx={{ mt: 1 }}
            >
              <Stack
                alignItems="center"
                spacing={1}
                direction="row"
              >
                <SvgIcon color="action">
                  <Users01Icon />
                </SvgIcon>
                <Typography
                  color="text.secondary"
                  noWrap
                  variant="overline"
                >
                  {company.employees}
                </Typography>
              </Stack>
              <Stack
                alignItems="center"
                spacing={1}
                direction="row"
              >
                <SvgIcon color="action">
                  <Star01Icon />
                </SvgIcon>
                <Typography
                  color="text.secondary"
                  noWrap
                  variant="overline"
                >
                  {company.averageRating}
                  /5
                </Typography>
              </Stack>
              <Stack
                alignItems="center"
                direction="row"
                spacing={0.5}
              >
                <SvgIcon
                  sx={{
                    color: 'background.paper',
                    '& path': {
                      fill: (theme) => {
                        return company.isVerified
                          ? theme.palette.success.main
                          : theme.palette.warning.main;
                      },
                      fillOpacity: 1,
                    },
                  }}
                >
                  {company.isVerified ? (
                    <AnnotationCheck />
                  ) : (
                    <AnnotationDots />
                  )}
                </SvgIcon>
                <Typography
                  noWrap
                  variant="overline"
                >
                  {company.isVerified ? 'Audit Completed' : 'Audit Pending'}
                </Typography>
              </Stack>
            </Stack>
          </div>
        </Stack>
        <Box sx={{ mt: 2 }}>
          <CompanyJobs jobs={company.jobs} />
        </Box>
      </CardContent>
    </Card>
  );
};

const Page = () => {
  const companies = [
    {
      averageRating: 4.5,
      employees: '50-100',
      id: 'PRO-LYR-001',
      isVerified: true,
      jobs: [
        {
          currency: '$',
          id: '560a3dfd48c1602f4ff5d6ac',
          isRemote: true,
          publishedAt: 1676565504343,
          salaryMax: '75k',
          salaryMin: '55k',
          title: 'Remote React / React',
        },
      ],
      logo: '/assets/companies/company-logo-1.svg',
      name: 'Augmastic Inc.',
      shortDescription: 'Building technologies',
    },
  ];

  usePageView();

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
                href={paths.dashboard.jobs.create}
                size="large"
                sx={{ mt: 3 }}
                variant="contained"
              >
                Get $LYRA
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
            {companies.map((company) => {
              console.log('COMPANY');
              console.log(company);
              console.log('\n');

              return (
                <CompanyCard
                  key={company.id}
                  company={company}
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
