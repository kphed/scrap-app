import { memo } from 'react';
import { Typography } from '@mui/material';

const Subtitle = ({
  isError,
  isSuccess,
  errorMsg,
}: {
  isError: boolean;
  isSuccess: boolean;
  errorMsg: string;
}) => {
  let text = 'Please complete the transaction in your wallet.';

  if (isError) {
    text = errorMsg;
  } else if (isSuccess) {
    text = 'Please wait for your transaction to be confirmed.';
  }

  return (
    <Typography
      color="text.secondary"
      variant="body2"
    >
      {text}
    </Typography>
  );
};

export default memo(Subtitle);
