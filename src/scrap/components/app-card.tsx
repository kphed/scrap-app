import NextLink from 'next/link';
import { Button, Stack } from '@mui/material';
import MainCard from './main-card';
import MainCardOptions from './main-card-options';

const AppCardButtons = () => (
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
);

const AppCard = ({ app }) => {
  return (
    <MainCard
      icon={app.icon}
      iconColor={app.iconColor}
      iconHeight={app.iconHeight}
      iconWidth={app.iconWidth}
      title={app.title}
      description={app.description}
      cardOptions={<MainCardOptions options={app.options} />}
      cardButtons={<AppCardButtons />}
    />
  );
};

export default AppCard;
