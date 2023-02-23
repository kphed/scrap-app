import PropTypes from 'prop-types';
import { Box, Stack, Typography } from '@mui/material';

export const TenantSwitch = (props) => {
  return (
    <>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
        {...props}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            color="inherit"
            variant="h6"
          >
            Scrap
          </Typography>
          <Typography
            color="neutral.400"
            variant="body2"
          ></Typography>
        </Box>
      </Stack>
    </>
  );
};

TenantSwitch.propTypes = {
  // @ts-ignore
  sx: PropTypes.object,
};
