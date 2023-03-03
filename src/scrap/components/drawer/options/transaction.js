import { useEffect } from 'react';
import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import Image from 'next/image';
import ErrorIcon from 'public/icons/error.png';
import PendingIcon from 'public/icons/pending.png';
import SuccessIcon from 'public/icons/check.png';
import { Avatar, Stack, Typography } from '@mui/material';
import StepperButtons from 'src/scrap/components/stepper/buttons';

const interpretErrorCode = (errorCode) => {
  if (errorCode === 'ACTION_REJECTED') {
    return 'The transaction was rejected.';
  }
};

const TransactionIcon = ({ isError, isSuccess }) => {
  let icon = PendingIcon;
  let iconBackgroundColor = 'warning.main';
  let iconHeight = 22.5;
  let iconWidth = 22.5;

  if (isError) {
    icon = ErrorIcon;
    iconBackgroundColor = 'error.main';
    iconHeight = 20;
    iconWidth = 20;
  } else if (isSuccess) {
    icon = SuccessIcon;
    iconBackgroundColor = 'success.main';
    iconHeight = 22.5;
    iconWidth = 22.5;
  }

  return (
    <Avatar
      sx={{
        backgroundColor: iconBackgroundColor,
        height: 50,
        width: 50,
      }}
    >
      <Image
        src={icon}
        height={iconHeight}
        width={iconWidth}
        alt=""
      />
    </Avatar>
  );
};

const TransactionTitle = ({ isError, isSuccess }) => {
  let text = 'Pending';

  if (isError) {
    text = 'Error';
  } else if (isSuccess) {
    text = 'Success';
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

const TransactionSubtitle = ({ isError, isSuccess, errorMsg }) => {
  let text = 'Please complete the transaction in your wallet.';

  if (isError) {
    text = errorMsg;
  } else if (isSuccess) {
    text = 'Your deposit was successful!';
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

const TransactionOption = ({
  isReady,
  prepareContractWriteParams,
  onBack,
  onNext,
}) => {
  const { config } = usePrepareContractWrite(prepareContractWriteParams);
  const { data, isLoading, error, isError, isSuccess, write } =
    useContractWrite(config);

  useEffect(() => {
    if (isReady && write && !isLoading && !isError && !isSuccess) write();
  }, [isReady, isLoading, isError, isSuccess, write]);

  return (
    <Stack spacing={2}>
      <TransactionIcon
        isError={isError}
        isSuccess={isSuccess}
      />
      <TransactionTitle
        isError={isError}
        isSuccess={isSuccess}
      />
      <TransactionSubtitle
        isError={isError}
        isSuccess={isSuccess}
        errorMsg={error && interpretErrorCode(error.cause.code)}
      />
      {data ? (
        <StepperButtons
          onNext={onNext}
          showNextIcon={false}
          nextText="Details"
        />
      ) : (
        <StepperButtons
          onBack={onBack}
          backVariant="outlined"
          backColor="primary"
        />
      )}
    </Stack>
  );
};

export default TransactionOption;
