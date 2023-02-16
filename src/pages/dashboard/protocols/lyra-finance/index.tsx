import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import NextLink from 'next/link';
import ChevronLeftIcon from '@untitled-ui/icons-react/build/esm/ChevronLeft';
import ChevronRightIcon from '@untitled-ui/icons-react/build/esm/ChevronRight';
import {
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  SvgIcon,
  Typography,
  Unstable_Grid2 as Grid,
} from '@mui/material';
import { jobsApi } from 'api/jobs';
import { useMounted } from 'hooks/use-mounted';
import { usePageView } from 'hooks/use-page-view';
import { Layout as DashboardLayout } from 'layouts/dashboard';
import { CompanyCard } from 'sections/dashboard/jobs/company-card';
import { JobListSearch } from 'sections/dashboard/jobs/job-list-search';
import { paths } from 'src/paths';
import lyraFinance from 'protocols/logos/lyra-finance.png';

const useCompanies = () => {
  const isMounted = useMounted();
  const [companies, setCompanies] = useState([]);

  const getCompanies = useCallback(async () => {
    try {
      const response = await jobsApi.getCompanies();

      if (isMounted()) {
        setCompanies(response);
      }
    } catch (err) {
      console.error(err);
    }
  }, [isMounted]);

  useEffect(
    () => {
      getCompanies();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return companies;
};

const Page = () => {
  const companies = useCompanies();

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
            <JobListSearch />
            {companies.map((company) => (
              <CompanyCard
                key={company.id}
                company={company}
              />
            ))}
            <Stack
              alignItems="center"
              direction="row"
              justifyContent="flex-end"
              spacing={2}
              sx={{
                px: 3,
                py: 2,
              }}
            >
              <IconButton disabled>
                <SvgIcon fontSize="small">
                  <ChevronLeftIcon />
                </SvgIcon>
              </IconButton>
              <IconButton>
                <SvgIcon fontSize="small">
                  <ChevronRightIcon />
                </SvgIcon>
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </>
  );
};

Page.getLayout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default Page;
