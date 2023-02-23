import { useSelector, useDispatch } from 'react-redux';
import {
  useAccount,
  useBalance,
  useContractRead,
  usePrepareContractWrite,
  useContractWrite,
} from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerDepositSlice from 'src/scrap/store/reducers/drawer/deposit';
import {
  ALLOWANCE_PARAMS,
  DEPOSIT_PARAMS,
  getDepositTokens,
  validateAmount,
  needsApproval,
  formatAmount,
} from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import InputOption from './options/input';
import ConfirmationOption from './options/confirmation';
import TransactionOption from './options/transaction';

const {
  setAmount,
  setActiveStep,
  incrementActiveStep,
  decrementActiveStep,
  setErrorMsg,
} = drawerDepositSlice.actions;

const Withdraw = ({ project, app }) => {
  const { activeStep, tokenIndex, amount, errorMsg } = useSelector(
    ({ drawerDeposit }) => drawerDeposit
  );
  const dispatch = useDispatch();
  const tokens = getDepositTokens(project, app);
  const {
    symbol: tokenSymbol,
    address: tokenAddress,
    depositFunctionName,
  } = tokens[tokenIndex];

  // Wagmi
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address,
    token: tokenAddress,
    watch: true,
  });
  const { data: allowance } = useContractRead({
    address: tokenAddress,
    abi: ALLOWANCE_PARAMS.ERC20_ABI,
    args: [address, ALLOWANCE_PARAMS.VAULT_ADDRESS],
    functionName: 'allowance',
  });
  const { config: depositConfig } = usePrepareContractWrite({
    address: DEPOSIT_PARAMS.VAULT_ADDRESS,
    abi: DEPOSIT_PARAMS.VAULT_ABI,
    functionName: depositFunctionName,
    args: [formatAmount(amount), address],
  });
  const {
    data,
    error,
    isError,
    isSuccess,
    write: deposit,
  } = useContractWrite(depositConfig);

  const onNext = () => dispatch(incrementActiveStep());
  const onBack = () => dispatch(decrementActiveStep());
  const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  const inputOnClick = () => {
    if (errorMsg) return dispatch(setErrorMsg(''));
  };

  const steps = [
    {
      title: 'INPUT AMOUNT',
      component: (
        <InputOption
          text="How much would you like to redeem?"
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
      title: 'CONFIRM REDEMPTION',
      component: (
        <ConfirmationOption
          text="Confirm the details below, then click submit to proceed with
          your redemption."
          leftTitle="Redeeming"
          leftSubtitle="wsLYRA"
          leftValue={amount}
          rightTitle="Receiving"
          rightSubtitle="stkLYRA"
          rightValue={0}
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

export default Withdraw;
