import NextLink from 'next/link';
import { Button, Stack } from '@mui/material';
import MainCard from './main-card';
import MainCardOptions from './main-card-options';

const PoolCardButtons = ({ link }) => (
  <Stack
    direction="row"
    justifyContent="end"
  >
    <Button
      color="primary"
      component={NextLink}
      style={{ borderRadius: 8, width: '108px', height: '42.5px' }}
      href={link}
      variant="contained"
      target="_blank"
      rel="noreferrer noopener"
    >
      Swap
    </Button>
  </Stack>
);

const PoolCard = (props) => {
  const { app, ...other } = props;

  return (
    <MainCard
      icon={app.icon}
      iconColor={app.iconColor}
      iconHeight={app.iconHeight}
      iconWidth={app.iconWidth}
      title={app.title}
      description={app.description}
      cardOptions={<MainCardOptions options={app.options} />}
      cardButtons={<PoolCardButtons link={app.link} />}
    />
  );
};

export default PoolCard;
