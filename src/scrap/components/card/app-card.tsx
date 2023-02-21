import { Button, Stack } from '@mui/material';
import MainCard from '.';
import MainCardOptions from './options';

const styles = {
  button: { borderRadius: 8, width: '108px', height: '42.5px' },
};

const AppCardButtons = ({ actions }) => (
  <Stack
    direction="row"
    justifyContent="end"
    spacing={1}
  >
    {actions.map(({ text, color, variant, action, disabled }) => (
      <Button
        key={text}
        color={color}
        variant={variant}
        onClick={action}
        disabled={disabled}
        style={styles.button}
      >
        {text}
      </Button>
    ))}
  </Stack>
);

const AppCard = ({ app, appActions = [] }) => {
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
