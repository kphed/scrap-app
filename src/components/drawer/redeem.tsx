import { memo, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAccount, useBalance } from 'wagmi';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import drawerRedeemSlice from 'src/store/reducers/drawer/redeem';
import { validateAmount } from '../../utils/contractNumbers';
// import {
//   useRedeemBalanceParams,
//   usePrepareContractWriteRedeemParams,
//   callStaticRedeem,
//   validateCallStaticRedeem,
//   formatInputValue,
//   formatDisplayValue,
// } from 'src/contracts/projects/lyra-finance';
import Stepper from '../../components/stepper';
import StepIcon from '../../components/stepper/icon';
import InputOption from './options/input';
import ConfirmationOption from './options/confirmation';
import TransactionOption from './options/deposit';

const { setAmount, setReceive, setErrorMsg } = drawerRedeemSlice.actions;

const getStepContentStyle = (activeStep, step) => ({
  borderLeftColor: 'divider',
  borderLeftWidth: 2,
  ml: '20px',
  ...(activeStep === step && {
    py: 4,
  }),
});

const Redeem = ({ activeStep, onNext, onBack }) => {
  // const { amount, receive, errorMsg } = useSelector(
  //   ({ drawerRedeem }) => drawerRedeem
  // );
  // const dispatch = useDispatch();
  // const tokenSymbol = 'wsLYRA';
  // // Wagmi
  // const { address } = useAccount();
  // const { data: balance } = useBalance(useRedeemBalanceParams(address));
  // // Store
  // const inputOnChange = ({ target }) => dispatch(setAmount(target.value));
  // const inputOnClick = () => {
  //   if (errorMsg) return dispatch(setErrorMsg(''));
  // };
  // const inputOnBlur = () => dispatch(setAmount(formatInputValue(amount)));
  // useEffect(() => {
  //   if (
  //     address &&
  //     balance &&
  //     validateCallStaticRedeem(address, activeStep, amount, balance.value)
  //   ) {
  //     (async function () {
  //       const assets = await callStaticRedeem(amount, address);
  //       dispatch(setReceive(assets));
  //     })();
  //   }
  // }, [address, activeStep, amount, balance]);
  // return (
  //   <Stepper activeStep={activeStep}>
  //     <Step>
  //       <StepLabel StepIconComponent={StepIcon}>
  //         <Typography
  //           sx={{ ml: 2 }}
  //           variant="overline"
  //         >
  //           INPUT AMOUNT
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 0)}>
  //         <InputOption
  //           text="How much would you like to redeem?"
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
  //           CONFIRM REDEMPTION
  //         </Typography>
  //       </StepLabel>
  //       <StepContent sx={getStepContentStyle(activeStep, 1)}>
  //         <ConfirmationOption
  //           text="Confirm the details below, then click submit to proceed with
  //         your redemption."
  //           topTitle="Redeeming"
  //           topSubtitle={tokenSymbol}
  //           topValue={amount}
  //           bottomTitle="Receiving"
  //           bottomSubtitle="stkLYRA"
  //           bottomValue={formatDisplayValue(receive)}
  //           onBack={onBack}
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
  //       <StepContent sx={getStepContentStyle(activeStep, 2)}>
  //         <TransactionOption
  //           isReady={activeStep === 2}
  //           prepareContractWriteParams={usePrepareContractWriteRedeemParams(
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

export default memo(Redeem);
