import { useSelector, useDispatch } from 'react-redux';
import { useAccount, useBalance, useContractRead } from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerDepositSlice from 'src/scrap/store/reducers/drawer/deposit';
import {
  ALLOWANCE_PARAMS,
  getDepositTokens,
  validateAmount,
  needsApproval,
} from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import SelectorOption from './options/selector';
import InputOption from './options/input';
import ButtonsOption from './options/buttons';
import ConfirmationOption from './options/confirmation';

const {
  setTokenIndex,
  setAmount,
  setActiveStep,
  incrementActiveStep,
  decrementActiveStep,
  setErrorMsg,
} = drawerDepositSlice.actions;

const Deposit = ({ project, app }) => {
  const { activeStep, tokenIndex, amount, errorMsg } = useSelector(
    ({ drawerDeposit }) => drawerDeposit
  );
  const dispatch = useDispatch();
  const tokens = getDepositTokens(project, app);
  const tokenSymbol = tokens[tokenIndex].symbol;
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address,
    token: tokens[tokenIndex].address,
    watch: true,
    cacheTime: 10000,
    staleTime: 10000,
  });
  const onSelect = (index) => dispatch(setTokenIndex(index));
  const onNext = () => dispatch(incrementActiveStep());
  const onBack = () => dispatch(decrementActiveStep());
  const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  const inputOnClick = () => {
    if (errorMsg) return dispatch(setErrorMsg(''));
  };

  const { data: allowance } = useContractRead({
    address: tokens[tokenIndex].address,
    abi: ALLOWANCE_PARAMS.ERC20_ABI,
    args: [address, ALLOWANCE_PARAMS.VAULT_ADDRESS],
    functionName: 'allowance',
  });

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
          text="Confirm your deposit details below, then click submit to proceed with
          your deposit."
          leftTitle="Depositing"
          leftSubtitle={tokenSymbol}
          leftValue={amount}
          rightTitle="Receiving"
          rightSubtitle="wsLYRA"
          rightValue={0}
          onBack={onBack}
          onNext={null}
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
