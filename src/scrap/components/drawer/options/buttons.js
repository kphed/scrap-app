import { memo } from 'react';
import { Stack, Typography, Button } from '@mui/material';

const ButtonsOption = ({ text, onBack, onNext, onNextText }) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">{text}</Typography>
      </div>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        <Button
          onClick={onNext}
          variant="contained"
          style={{ height: '40px', width: '125px' }}
        >
          {onNextText}
        </Button>
        <Button
          color="inherit"
          onClick={onBack}
        >
          Back
        </Button>
      </Stack>
    </Stack>
  );
};

export default memo(ButtonsOption);
