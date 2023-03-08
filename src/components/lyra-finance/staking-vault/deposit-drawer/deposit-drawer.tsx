import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAccount, useBalance, useContractRead } from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerDepositSlice from 'src/store/reducers/drawer/deposit';
import {
  validateAmount,
  needsApproval,
} from '../../../../utils/contractNumbers';
import Stepper from '../../../stepper';
import StepIcon from '../../../stepper/icon';
import SelectorOption from './steps/select-token';
// import InputOption from './options/input';
// import ConfirmationOption from './options/confirmation';
// import ApprovalOption from './options/approval';
// import TransactionOption from './options/deposit';

const { setTokenIndex, setAmount, setReceive, setErrorMsg } =
  drawerDepositSlice.actions;

const typographyProps: { sx: { ml: number }; variant: 'overline' } = {
  sx: { ml: 2 },
  variant: 'overline',
};

const getStepContentStyle = (activeStep, step) => ({
  borderLeftColor: 'divider',
  borderLeftWidth: 2,
  ml: '20px',
  ...(activeStep === step && {
    py: 4,
  }),
});

const DepositDrawer = ({
  activeStep,
  selectorOptionProps,
  lyraBalance,
  stkLyraBalance,
}: {
  activeStep: number;
  selectorOptionProps: {
    text: string;
    selectedOption: string;
    options: string[];
    onSelect: (tokenIndex: number) => void;
    onNext: any;
  };
  lyraBalance: string;
  stkLyraBalance: string;
}) => (
  <Stepper activeStep={activeStep}>
    <Step>
      <StepLabel StepIconComponent={StepIcon}>
        <Typography {...typographyProps}>SELECT TOKEN</Typography>
      </StepLabel>
      <StepContent sx={getStepContentStyle(activeStep, 0)}>
        <SelectorOption {...selectorOptionProps} />
      </StepContent>
    </Step>
    {/* <Step>
      <StepLabel StepIconComponent={StepIcon}>
        <Typography {...typographyProps}>INPUT AMOUNT</Typography>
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
        <Typography {...typographyProps}>APPROVE VAULT</Typography>
      </StepLabel>
      <StepContent sx={getStepContentStyle(activeStep, 2)}>
        <ApprovalOption
          isReady={activeStep === 2}
          prepareContractWriteParams={usePrepareContractWriteApproveParams(
            tokenIndex
          )}
          onBack={onBack}
          onNext={() => setActiveStep(3)}
        />
      </StepContent>
    </Step>
    <Step>
      <StepLabel StepIconComponent={StepIcon}>
        <Typography {...typographyProps}>CONFIRM DEPOSIT</Typography>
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
          onNext={onNext}
        />
      </StepContent>
    </Step>
    <Step>
      <StepLabel StepIconComponent={StepIcon}>
        <Typography {...typographyProps}>TRANSACTION DETAILS</Typography>
      </StepLabel>
      <StepContent sx={getStepContentStyle(activeStep, 4)}>
        <TransactionOption
          isReady={activeStep === 4}
          prepareContractWriteParams={usePrepareContractWriteDepositParams(
            tokenIndex,
            amount,
            address
          )}
          onBack={onBack}
          onNext={null}
        />
      </StepContent>
    </Step> */}
  </Stepper>
);

export default memo(DepositDrawer);
