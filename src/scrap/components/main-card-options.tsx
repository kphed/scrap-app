import { Stack, Typography, Card, Divider, SvgIcon } from '@mui/material';

const MainCardOptions = ({ options = [], ...other }) => {
  return (
    <Card
      variant="outlined"
      {...other}
    >
      <Stack divider={<Divider />}>
        {options.map(({ id, icon, title, subtitle }) => {
          return (
            <Stack
              alignItems="center"
              direction="row"
              flexWrap="wrap"
              justifyContent="space-between"
              key={id}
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
                <SvgIcon color="success">{icon}</SvgIcon>
                <Typography variant="subtitle1">
                  {title.toUpperCase()}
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
                  {subtitle}
                </Typography>
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </Card>
  );
};

export default MainCardOptions;
