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
import {
  validateAmount,
  needsApproval,
  formatReceive,
} from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import {
  tokens,
  useBalanceParams,
  useContractReadAllowanceParams,
  usePrepareContractWriteDepositParams,
  callStaticDeposit,
} from 'src/contracts/projects/lyra-finance';
import SelectorOption from './options/selector';
import InputOption from './options/input';
import ButtonsOption from './options/buttons';
import ConfirmationOption from './options/confirmation';
import TransactionOption from './options/transaction';

const {
  setTokenIndex,
  setAmount,
  setReceive,
  setActiveStep,
  incrementActiveStep,
  decrementActiveStep,
  setErrorMsg,
} = drawerDepositSlice.actions;

const Deposit = () => {
  const { activeStep, tokenIndex, amount, receive, errorMsg } = useSelector(
    ({ drawerDeposit }) => drawerDeposit
  );
  const dispatch = useDispatch();
  const tokenSymbol = tokens[tokenIndex];

  // Wagmi
  const { address } = useAccount();
  const { data: balance } = useBalance(useBalanceParams(tokenIndex, address));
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
  const onNext = () => dispatch(incrementActiveStep());
  const onBack = () => dispatch(decrementActiveStep());
  const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  const inputOnClick = () => {
    if (errorMsg) return dispatch(setErrorMsg(''));
  };

  useEffect(() => {
    if (address && activeStep === 1 && amount !== '0') {
      (async function () {
        const shares = await callStaticDeposit(tokenIndex, amount, address);

        dispatch(setReceive(shares));
      })();
    }
  }, [address, activeStep, amount, receive]);

  const steps = [
    {
      title: 'SELECT TOKEN',
      component: (
        <SelectorOption
          selectedOption={tokenSymbol}
          text="Which token would you like to deposit?"
          options={tokens}
          onSelect={onSelect}
          onNext={onNext}
        />
      ),
    },
    {
      title: 'INPUT AMOUNT',
      component: (
        <InputOption
          text="How much would you like to deposit?"
          inputError={errorMsg}
          inputLabel="Amount"
          inputValue={amount}
          inputOnChange={inputOnChange}
          inputOnClick={inputOnClick}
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
      ),
    },
    {
      title: 'APPROVE VAULT',
      component: (
        <ButtonsOption
          text="Enable Robo Vault to deposit your tokens"
          onBack={onBack}
          onNext={onNext}
          onNextText="Approve"
        />
      ),
    },
    {
      title: 'CONFIRM DEPOSIT',
      component: (
        <ConfirmationOption
          text="Confirm the details below, then click submit to proceed with
          your deposit."
          leftTitle="Depositing"
          leftSubtitle={tokenSymbol}
          leftValue={amount}
          rightTitle="Receiving"
          rightSubtitle="wsLYRA"
          rightValue={formatReceive(receive)}
          onBack={onBack}
          onNext={() => {
            deposit();
            onNext();
          }}
        />
      ),
    },
    {
      title: 'TRANSACTION DETAILS',
      component: (
        <TransactionOption
          data={data}
          error={error}
          isError={isError}
          isSuccess={isSuccess}
          onBack={onBack}
          onNext={deposit}
        />
      ),
    },
  ];

  return (
    <Stepper activeStep={activeStep}>
      {steps.map((step, index) => {
        const isCurrentStep = activeStep === index;

        return (
          <Step key={step.title}>
            <StepLabel StepIconComponent={StepIcon}>
              <Typography
                sx={{ ml: 2 }}
                variant="overline"
              >
                {step.title}
              </Typography>
            </StepLabel>
            <StepContent
              sx={{
                borderLeftColor: 'divider',
                borderLeftWidth: 2,
                ml: '20px',
                ...(isCurrentStep && {
                  py: 4,
                }),
              }}
            >
              {step.component}
            </StepContent>
          </Step>
        );
      })}
    </Stepper>
  );
};

export default Deposit;
