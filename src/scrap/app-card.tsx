import Image from 'next/image';
import NextLink from 'next/link';
import {
  Box,
  Button,
  Link,
  Stack,
  Typography,
  Card,
  CardContent,
  Avatar,
  Divider,
  SvgIcon,
} from '@mui/material';
import { paths } from 'src/paths';

const AppCardOptions = (props) => {
  const { options = [], ...other } = props;

  return (
    <Card
      variant="outlined"
      {...other}
    >
      <Stack divider={<Divider />}>
        {options.map((option) => {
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
              <Stack
                alignItems="center"
                direction="row"
                spacing={2}
              >
                <SvgIcon color="success">{option.icon}</SvgIcon>
                <Typography variant="subtitle1">
                  {option.title.toUpperCase()}
                </Typography>
              </Stack>
              <Stack
                alignItems="center"
                direction="row"
                spacing={2}
              >
                <Typography
                  color="text.secondary"
                  variant="subtitle1"
                  style={{ fontSize: '14px' }}
                >
                  {option.subtitle}
                </Typography>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
};

const AppCard = (props) => {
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
          <Stack spacing={1}>
            <Link
              color="text.primary"
              component={NextLink}
              href={paths.dashboard.jobs.companies.details}
              variant="h6"
            >
              {app.name}
            </Link>
            <Typography variant="body2">{app.description}</Typography>
          </Stack>
        </Stack>
        <Box sx={{ mt: 3, mb: 3 }}>
          <AppCardOptions options={app.options} />
        </Box>
        <Stack
          direction="row"
          justifyContent="end"
          spacing={1}
        >
          <Button
            color="primary"
            component={NextLink}
            style={{ borderRadius: 8, width: '108px', height: '42.5px' }}
            href=""
            variant="contained"
          >
            Deposit
          </Button>
          <Button
            color="primary"
            component={NextLink}
            style={{ borderRadius: 8, width: '108px', height: '42.5px' }}
            href=""
            variant="outlined"
          >
            Withdraw
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AppCard;
