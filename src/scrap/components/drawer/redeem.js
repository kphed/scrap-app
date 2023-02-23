import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  useAccount,
  useBalance,
  usePrepareContractWrite,
  useContractWrite,
} from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerRedeemSlice from 'src/scrap/store/reducers/drawer/redeem';
import {
  VAULT_PARAMS,
  getRedeemTokens,
  validateAmount,
  formatAmount,
  formatReceive,
  callStaticRedeemWsLYRA,
} from 'src/scrap/data/drawer';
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

const Redeem = ({ project, app }) => {
  const { activeStep, amount, receive, errorMsg } = useSelector(
    ({ drawerRedeem }) => drawerRedeem
  );
  const dispatch = useDispatch();
  const {
    symbol: tokenSymbol,
    address: tokenAddress,
    redeemFunctionName,
  } = getRedeemTokens(project, app)[0];

  // Wagmi
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address,
    token: tokenAddress,
    watch: true,
  });
  const { config: redeemConfig } = usePrepareContractWrite({
    address: VAULT_PARAMS.VAULT_ADDRESS,
    abi: VAULT_PARAMS.VAULT_ABI,
    functionName: redeemFunctionName,
    args: [formatAmount(amount), address, address],
  });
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

  useEffect(() => {
    if (address && activeStep === 0 && amount !== '0') {
      const formattedAmount = formatAmount(amount);

      callStaticRedeemWsLYRA(formattedAmount, address).then((assets) =>
        dispatch(setReceive(assets.toString()))
      );
    }
  }, [address, activeStep, amount, receive]);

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
          leftSubtitle={tokenSymbol}
          leftValue={amount}
          rightTitle="Receiving"
          rightSubtitle="stkLYRA"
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

export default Redeem;
