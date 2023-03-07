import { memo, useEffect } from 'react';
import { usePrepareContractWrite, useContractWrite } from 'wagmi';
import { Stack } from '@mui/material';
import StepperButtons from 'src/scrap/stepper/buttons';
import TransactionIcon from './transaction/icon';
import TransactionTitle from './transaction/title';
import TransactionSubtitle from './transaction/subtitle';

const interpretErrorCode = (errorCode: string) => {
  if (errorCode === 'ACTION_REJECTED') {
    return 'The transaction was rejected.';
  }

  return '';
};

const Approval = ({
  isReady,
  prepareContractWriteParams,
  onBack,
  onNext,
}: {
  isReady: boolean;
  prepareContractWriteParams: any;
  onBack: any;
  onNext: any;
}) => {
  const { config }: any = usePrepareContractWrite(prepareContractWriteParams);
  const { data, isLoading, error, isError, isSuccess, write } =
    useContractWrite(config);
  const txError = error
    ? { ...error }
    : {
        cause: {
          code: '',
        },
      };

  useEffect(() => {
    if (isReady && write && !isLoading && !isError && !isSuccess) write();
  }, [isReady, isLoading, isError, isSuccess, write]);

  useEffect(() => {
    if (isReady && data && data.hash) {
      (async () => {
        await data.wait(1);

        onNext();
      })();
    }
  }, [isReady, data, onNext]);

  return (
    <Stack spacing={2}>
      <TransactionIcon isError={isError} />
      <TransactionTitle
        isError={isError}
        isSuccess={isSuccess}
      />
      <TransactionSubtitle
        isError={isError}
        isSuccess={isSuccess}
        errorMsg={interpretErrorCode(txError.cause.code)}
      />
      {isError ? (
        <StepperButtons
          onBack={onBack}
          backVariant="outlined"
          backColor="primary"
        />
      ) : null}
    </Stack>
  );
};

export default memo(Approval);
