import { memo } from 'react';
import { Typography } from '@mui/material';

const Title = ({
  isError,
  isSuccess,
}: {
  isError: boolean;
  isSuccess: boolean;
}) => {
  let text = 'Pending';

  if (isError) {
    text = 'Error';
  } else if (isSuccess) {
    text = 'Submitted';
  }

  return (
    <Typography
      variant="h6"
      sx={{ mt: 2 }}
    >
      {text}
    </Typography>
  );
};

export default memo(Title);
