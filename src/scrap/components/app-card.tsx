import NextLink from 'next/link';
import { Button, Stack } from '@mui/material';
import MainCard from './main-card';
import MainCardOptions from './main-card-options';

const AppCardButtons = ({ actions }) => (
  <Stack
    direction="row"
    justifyContent="end"
    spacing={1}
  >
    <Button
      color="primary"
      variant="contained"
      onClick={actions.deposit}
      style={{ borderRadius: 8, width: '108px', height: '42.5px' }}
    >
      Deposit
    </Button>
    <Button
      color="primary"
      onClick={actions.withdraw}
      style={{ borderRadius: 8, width: '108px', height: '42.5px' }}
      variant="outlined"
    >
      Withdraw
    </Button>
  </Stack>
);

const AppCard = ({ app, appActions = {} }) => {
  return (
    <MainCard
      icon={app.icon}
      iconColor={app.iconColor}
      iconHeight={app.iconHeight}
      iconWidth={app.iconWidth}
      title={app.title}
      description={app.description}
      cardOptions={<MainCardOptions options={app.options} />}
      cardButtons={<AppCardButtons actions={appActions} />}
    />
  );
};

export default AppCard;
