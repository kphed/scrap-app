import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  useAccount,
  useBalance,
  useContractRead,
  usePrepareContractWrite,
  useContractWrite,
} from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerDepositSlice from 'store/reducers/drawer/deposit';
import { validateAmount, needsApproval } from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import {
  depositTokens,
  useDepositBalanceParams,
  useContractReadAllowanceParams,
  usePrepareContractWriteDepositParams,
  callStaticDeposit,
  validateCallStaticDeposit,
  formatInputValue,
  formatDisplayValue,
} from 'src/contracts/projects/lyra-finance';
import SelectorOption from './options/selector';
import InputOption from './options/input';
import ButtonsOption from './options/buttons';
import ConfirmationOption from './options/confirmation';
import TransactionOption from './options/transaction';

const { setTokenIndex, setAmount, setReceive, setErrorMsg } =
  drawerDepositSlice.actions;

const getStepContentStyle = (activeStep, step) => ({
  borderLeftColor: 'divider',
  borderLeftWidth: 2,
  ml: '20px',
  ...(activeStep === step && {
    py: 4,
  }),
});

const Deposit = ({ activeStep, setActiveStep, onNext, onBack }) => {
  const { tokenIndex, amount, receive, errorMsg } = useSelector(
    ({ drawerDeposit }) => drawerDeposit
  );
  const dispatch = useDispatch();
  const tokenSymbol = depositTokens[tokenIndex];

  // Wagmi
  const { address } = useAccount();
  const { data: balance } = useBalance(
    useDepositBalanceParams(tokenIndex, address)
  );
  const { data: allowance } = useContractRead(
    useContractReadAllowanceParams(tokenIndex, address)
  );
  const { config: depositConfig } = usePrepareContractWrite(
    usePrepareContractWriteDepositParams(tokenIndex, amount, address)
  );
  const {
    data,
    error,
    isError,
    isSuccess,
    write: deposit,
  } = useContractWrite(depositConfig);

  // Store
  const onSelect = (index) => dispatch(setTokenIndex(index));
  const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  const inputOnBlur = () => dispatch(setAmount(formatInputValue(amount)));
  const inputOnClick = () => {
    if (errorMsg) return dispatch(setErrorMsg(''));
  };

  useEffect(() => {
    if (
      address &&
      balance &&
      validateCallStaticDeposit(address, activeStep, amount, balance.value)
    ) {
      (async function () {
        const shares = await callStaticDeposit(tokenIndex, amount, address);

        dispatch(setReceive(shares));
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
            SELECT TOKEN
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 0)}>
          <SelectorOption
            selectedOption={tokenSymbol}
            text="Which token would you like to deposit?"
            options={depositTokens}
            onSelect={onSelect}
            onNext={onNext}
          />
        </StepContent>
      </Step>
      <Step>
        <StepLabel StepIconComponent={StepIcon}>
          <Typography
            sx={{ ml: 2 }}
            variant="overline"
          >
            INPUT AMOUNT
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 1)}>
          <InputOption
            text="How much would you like to deposit?"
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

              // Skip approval step if allowance is sufficient
              if (!needsApproval(amount, allowance)) {
                return dispatch(setActiveStep(activeStep + 2));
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
            APPROVE VAULT
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 2)}>
          <ButtonsOption
            text="Enable Robo Vault to deposit your tokens"
            onBack={onBack}
            onNext={onNext}
            onNextText="Approve"
          />
        </StepContent>
      </Step>
      <Step>
        <StepLabel StepIconComponent={StepIcon}>
          <Typography
            sx={{ ml: 2 }}
            variant="overline"
          >
            CONFIRM DEPOSIT
          </Typography>
        </StepLabel>
        <StepContent sx={getStepContentStyle(activeStep, 3)}>
          <ConfirmationOption
            text="Confirm the details below, then click submit to proceed with
          your deposit."
            topTitle="Depositing"
            topSubtitle={tokenSymbol}
            topValue={amount}
            bottomTitle="Receiving"
            bottomSubtitle="wsLYRA"
            bottomValue={formatDisplayValue(receive)}
            onBack={() => {
              // Skip approval step if allowance is sufficient
              if (!needsApproval(amount, allowance)) {
                return dispatch(setActiveStep(1));
              }

              onBack();
            }}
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
        <StepContent sx={getStepContentStyle(activeStep, 4)}>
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

export default Deposit;
