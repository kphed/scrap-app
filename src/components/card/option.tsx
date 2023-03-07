import { memo, ReactNode } from 'react';
import { Stack, Typography } from '@mui/material';
import { Scrollbar } from 'src/components/scrollbar';

const styles = {
  container: {
    height: 67.5,
    px: 2,
    py: 1.5,
    minWidth: 420,
  },
  subtitle: {
    fontSize: 14,
  },
};

const CardOption = ({
  icon,
  title,
  subtitle,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
}) => {
  return (
    <Scrollbar>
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
          {icon}
          <Typography variant="subtitle1">{title}</Typography>
        </Stack>
        <Typography
          color="text.secondary"
          variant="subtitle1"
          style={styles.subtitle}
        >
          {subtitle}
        </Typography>
      </Stack>
    </Scrollbar>
  );
};

export default memo(CardOption);
