import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  useAccount,
  useBalance,
  usePrepareContractWrite,
  useContractWrite,
} from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerRedeemSlice from 'store/reducers/drawer/redeem';
import { validateAmount } from 'src/scrap/data/drawer';
import {
  useRedeemBalanceParams,
  usePrepareContractWriteRedeemParams,
  callStaticRedeem,
  validateCallStaticRedeem,
  formatInputValue,
  formatDisplayValue,
} from 'src/contracts/projects/lyra-finance';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import InputOption from './options/input';
import ConfirmationOption from './options/confirmation';
import TransactionOption from './options/transaction';

const {
  setAmount,
  setReceive,
  incrementActiveStep,
  decrementActiveStep,
  setErrorMsg,
} = drawerRedeemSlice.actions;

const getStepContentStyle = (activeStep, step) => ({
  borderLeftColor: 'divider',
  borderLeftWidth: 2,
  ml: '20px',
  ...(activeStep === step && {
    py: 4,
  }),
});

const Redeem = () => {
  const { activeStep, amount, receive, errorMsg } = useSelector(
    ({ drawerRedeem }) => drawerRedeem
  );
  const dispatch = useDispatch();
  const tokenSymbol = 'wsLYRA';

  // Wagmi
  const { address } = useAccount();
  const { data: balance } = useBalance(useRedeemBalanceParams(address));
  const { config: redeemConfig } = usePrepareContractWrite(
    usePrepareContractWriteRedeemParams(amount, address)
  );
  const {
    data,
    error,
    isError,
    isSuccess,
    write: deposit,
  } = useContractWrite(redeemConfig);

  // Store
  const onNext = () => dispatch(incrementActiveStep());
  const onBack = () => dispatch(decrementActiveStep());
  const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  const inputOnClick = () => {
    if (errorMsg) return dispatch(setErrorMsg(''));
  };
  const inputOnBlur = () => dispatch(setAmount(formatInputValue(amount)));

  useEffect(() => {
    if (
      address &&
      balance &&
      validateCallStaticRedeem(address, activeStep, amount, balance.value)
    ) {
      (async function () {
        const assets = await callStaticRedeem(amount, address);

        dispatch(setReceive(assets));
      })();
    }
  }, [address, activeStep, amount, balance]);

  return (
    <Stepper activeStep={activeStep}>
      <Step>
        <StepLabel StepIconComponent={StepIcon}>
          <Typography
            sx={{ ml: 2 }}
            variant="overline"
          >
            INPUT AMOUNT
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 0)}>
          <InputOption
            text="How much would you like to redeem?"
            inputError={errorMsg}
            inputLabel="Amount"
            inputValue={amount}
            inputOnChange={inputOnChange}
            inputOnClick={inputOnClick}
            inputOnBlur={inputOnBlur}
            formHelperText={`Balance: ${
              balance ? balance.formatted : '0'
            } ${tokenSymbol}`}
            onBack={onBack}
            onNext={() => {
              const _errorMsg = validateAmount(amount, balance.value);

              if (_errorMsg) {
                return dispatch(setErrorMsg(_errorMsg));
              }

              onNext();
            }}
          />
        </StepContent>
      </Step>
      <Step>
        <StepLabel StepIconComponent={StepIcon}>
          <Typography
            sx={{ ml: 2 }}
            variant="overline"
          >
            CONFIRM REDEMPTION
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 1)}>
          <ConfirmationOption
            text="Confirm the details below, then click submit to proceed with
          your redemption."
            topTitle="Redeeming"
            topSubtitle={tokenSymbol}
            topValue={amount}
            bottomTitle="Receiving"
            bottomSubtitle="stkLYRA"
            bottomValue={formatDisplayValue(receive)}
            onBack={onBack}
            onNext={() => {
              deposit();
              onNext();
            }}
          />
        </StepContent>
      </Step>
      <Step>
        <StepLabel StepIconComponent={StepIcon}>
          <Typography
            sx={{ ml: 2 }}
            variant="overline"
          >
            TRANSACTION DETAILS
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 2)}>
          <TransactionOption
            data={data}
            error={error}
            isError={isError}
            isSuccess={isSuccess}
            onBack={onBack}
            onNext={deposit}
          />
        </StepContent>
      </Step>
    </Stepper>
  );
};

export default Redeem;
