import { memo, useEffect, useState } from 'react';
import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import Link from 'next/link';
import Image from 'next/image';
import { Avatar, Stack, Typography, Button } from '@mui/material';
import StepperButtons from 'src/scrap/stepper/buttons';

const interpretErrorCode = (errorCode) => {
  if (errorCode === 'ACTION_REJECTED') {
    return 'The transaction was rejected.';
  }
};

const TransactionIcon = ({ isError, isSuccess, txHash }) => {
  let icon = '/icons/pending.png';
  let iconBackgroundColor = 'warning.main';
  let iconHeight = 22.5;
  let iconWidth = 22.5;

  if (isError) {
    icon = '/icons/error.png';
    iconBackgroundColor = 'error.main';
    iconHeight = 20;
    iconWidth = 20;
  } else if (isSuccess && txHash) {
    icon = '/icons/check.png';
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

const TransactionTitle = ({ isError, isSuccess, txHash }) => {
  let text = 'Pending';

  if (isError) {
    text = 'Error';
  } else if (isSuccess && txHash) {
    text = 'Success';
  } else if (isSuccess && !txHash) {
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

const TransactionSubtitle = ({ isError, isSuccess, txHash, errorMsg }) => {
  let text = 'Please complete the transaction in your wallet.';

  if (isError) {
    text = errorMsg;
  } else if (isSuccess && txHash) {
    text = 'Your transaction was successful!';
  } else if (isSuccess && !txHash) {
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

const Deposit = ({
  isReady,
  prepareContractWriteParams,
  onBack,
}: {
  isReady: boolean;
  prepareContractWriteParams: any;
  onBack: any;
}) => {
  const [txHash, setTxHash] = useState('');
  const { config }: any = usePrepareContractWrite(prepareContractWriteParams);
  const { data, isLoading, error, isError, isSuccess, write } =
    useContractWrite(config);

  useEffect(() => {
    if (isReady && write && !isLoading && !isError && !isSuccess && !txHash)
      write();
  }, [isReady, isLoading, isError, isSuccess, write, txHash]);

  useEffect(() => {
    if (data && data.hash && !txHash) {
      (async () => {
        await data.wait(1);

        setTxHash(data.hash);
      })();
    }
  }, [data, txHash]);

  return (
    <Stack spacing={2}>
      <TransactionIcon
        isError={isError}
        isSuccess={isSuccess}
        txHash={txHash}
      />
      <TransactionTitle
        isError={isError}
        isSuccess={isSuccess}
        txHash={txHash}
      />
      <TransactionSubtitle
        isError={isError}
        isSuccess={isSuccess}
        txHash={txHash}
        errorMsg={error && interpretErrorCode(error.cause.code)}
      />
      {txHash ? (
        <Button
          component={Link}
          href={`https://etherscan.io/tx/${txHash}`}
          color="primary"
          variant="contained"
          target="_blank"
          rel="noreferrer noopener"
          style={{ height: '40px', width: '125px' }}
        >
          See Details
        </Button>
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

export default memo(Deposit);
