import { Stack, Typography, SvgIcon } from '@mui/material';

const styles = {
  container: {
    height: 67.5,
    px: 2,
    py: 1.5,
  },
  subtitle: {
    fontSize: 14,
  },
};

const CardOption = ({ icon, title, subtitle }) => {
  return (
    <Stack
      alignItems="center"
      direction="row"
      flexWrap="wrap"
      justifyContent="space-between"
      sx={styles.container}
    >
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        <SvgIcon color="success">{icon}</SvgIcon>
        <Typography variant="subtitle1">{title}</Typography>
      </Stack>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        <Typography
          color="text.secondary"
          variant="subtitle1"
          style={styles.subtitle}
        >
          {subtitle}
        </Typography>
      </Stack>
    </Stack>
  );
};

export default CardOption;
