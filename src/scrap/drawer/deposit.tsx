import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAccount, useBalance, useContractRead } from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerDepositSlice from 'src/store/reducers/drawer/deposit';
import { validateAmount, needsApproval } from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/stepper';
import StepIcon from 'src/scrap/stepper/step-icon';
import {
  depositTokenSymbols,
  depositTokenAddresses,
  useBalanceParams,
  useContractReadAllowanceParams,
  usePrepareContractWriteDepositParams,
  usePrepareContractWriteApproveParams,
  callStaticDeposit,
  validateCallStaticDeposit,
  formatInputValue,
  formatDisplayValue,
} from 'src/contracts/projects/lyra-finance';
import SelectorOption from './options/selector';
import InputOption from './options/input';
import ConfirmationOption from './options/confirmation';
import ApprovalOption from './options/approval';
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
  // const { tokenIndex, amount, receive, errorMsg } = useSelector(
  //   ({ drawerDeposit }) => drawerDeposit
  // );
  // const dispatch = useDispatch();
  // const tokenSymbol = depositTokenSymbols[tokenIndex];
  // // Wagmi
  // const { address } = useAccount();
  // const { data: balance } = useBalance(
  //   useBalanceParams(address, depositTokenAddresses[tokenIndex])
  // );
  // const {
  //   data: allowance,
  // }: {
  //   data: any;
  // } = useContractRead({
  //   ...useContractReadAllowanceParams(tokenIndex, address),
  //   watch: true,
  // });
  // // Store
  // const onSelect = (index) => dispatch(setTokenIndex(index));
  // const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  // const inputOnBlur = () => dispatch(setAmount(formatInputValue(amount)));
  // const inputOnClick = () => {
  //   if (errorMsg) return dispatch(setErrorMsg(''));
  // };
  // useEffect(() => {
  //   if (
  //     address &&
  //     balance &&
  //     !needsApproval(amount, allowance.toString()) &&
  //     validateCallStaticDeposit(address, activeStep, amount, balance.value)
  //   ) {
  //     (async function () {
  //       const shares = await callStaticDeposit(tokenIndex, amount, address);
  //       dispatch(setReceive(shares));
  //     })();
  //   }
  // }, [address, activeStep, amount, allowance, balance, tokenIndex, dispatch]);
  // return (
  //   <Stepper activeStep={activeStep}>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           SELECT TOKEN
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 0)}>
  //         <SelectorOption
  //           selectedOption={tokenSymbol}
  //           text="Which token would you like to deposit?"
  //           options={depositTokenSymbols}
  //           onSelect={onSelect}
  //           onNext={onNext}
  //         />
  //       </StepContent>
  //     </Step>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           INPUT AMOUNT
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 1)}>
  //         <InputOption
  //           text="How much would you like to deposit?"
  //           inputError={errorMsg}
  //           inputLabel="Amount"
  //           inputValue={amount}
  //           inputOnChange={inputOnChange}
  //           inputOnClick={inputOnClick}
  //           inputOnBlur={inputOnBlur}
  //           formHelperText={`Balance: ${
  //             balance ? balance.formatted : '0'
  //           } ${tokenSymbol}`}
  //           onBack={onBack}
  //           onNext={() => {
  //             const _errorMsg = validateAmount(amount, balance.value);
  //             if (_errorMsg) {
  //               return dispatch(setErrorMsg(_errorMsg));
  //             }
  //             // Skip approval step if allowance is sufficient
  //             if (!needsApproval(amount, allowance)) {
  //               return dispatch(setActiveStep(activeStep + 2));
  //             }
  //             onNext();
  //           }}
  //         />
  //       </StepContent>
  //     </Step>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           APPROVE VAULT
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 2)}>
  //         <ApprovalOption
  //           isReady={activeStep === 2}
  //           prepareContractWriteParams={usePrepareContractWriteApproveParams(
  //             tokenIndex
  //           )}
  //           onBack={onBack}
  //           onNext={() => setActiveStep(3)}
  //         />
  //       </StepContent>
  //     </Step>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           CONFIRM DEPOSIT
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 3)}>
  //         <ConfirmationOption
  //           text="Confirm the details below, then click submit to proceed with
  //         your deposit."
  //           topTitle="Depositing"
  //           topSubtitle={tokenSymbol}
  //           topValue={amount}
  //           bottomTitle="Receiving"
  //           bottomSubtitle="wsLYRA"
  //           bottomValue={formatDisplayValue(receive)}
  //           onBack={() => {
  //             // Skip approval step if allowance is sufficient
  //             if (!needsApproval(amount, allowance)) {
  //               return dispatch(setActiveStep(1));
  //             }
  //             onBack();
  //           }}
  //           onNext={onNext}
  //         />
  //       </StepContent>
  //     </Step>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           TRANSACTION DETAILS
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 4)}>
  //         <TransactionOption
  //           isReady={activeStep === 4}
  //           prepareContractWriteParams={usePrepareContractWriteDepositParams(
  //             tokenIndex,
  //             amount,
  //             address
  //           )}
  //           onBack={onBack}
  //           onNext={null}
  //         />
  //       </StepContent>
  //     </Step>
  //   </Stepper>
  // );
};

export default memo(Deposit);
