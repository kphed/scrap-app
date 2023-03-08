import { memo, useEffect } from 'react';
import { ethers } from 'ethers';
import { BigNumber } from 'bignumber.js';
import { useSelector, useDispatch } from 'react-redux';
import { useBalance, useContractRead } from 'wagmi';
import drawerSlice from '../../../../store/reducers/drawer';
import drawerDepositSlice from '../../../../store/reducers/drawer/deposit';
import {
  validateAmount,
  needsApproval,
} from '../../../../utils/contractNumbers';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import erc20Abi from '../../../../contracts/abi/erc20.json';
import DepositDrawer from './deposit-drawer';

const { setActiveStep, incrementActiveStep, decrementActiveStep } =
  drawerSlice.actions;
const { setTokenIndex, setAmount, setReceive, setErrorMsg } =
  drawerDepositSlice.actions;

const tokenSymbols = ['LYRA', 'stkLYRA'];

const DepositDrawerContainer = ({ address }: { address: `0x${string}` }) => {
  const {
    activeStep,
    tokenIndex,
    amount,
    receive,
    errorMsg,
  }: {
    activeStep: number;
    tokenIndex: number;
    amount: string;
    receive: string;
    errorMsg: string;
  } = useSelector(({ depositDrawer, drawer: { activeStep } }: any) => ({
    activeStep,
    ...depositDrawer,
  }));
  const dispatch = useDispatch();
  const { data: lyraBalance } = useBalance({
    address,
    token: lyra.address,
  });
  const { data: stkLyraBalance } = useBalance({
    address,
    token: stkLyra.address,
  });
  const { data: lyraAllowance }: { data: ethers.BigNumber | undefined } =
    useContractRead({
      address: lyra.address,
      abi: erc20Abi,
      functionName: 'allowance',
      args: [address, wsLyraVault.address],
    });
  const { data: stkLyraAllowance }: { data: ethers.BigNumber | undefined } =
    useContractRead({
      address: stkLyra.address,
      abi: erc20Abi,
      functionName: 'allowance',
      args: [address, wsLyraVault.address],
    });
  const formattedLyraBalance = lyraBalance
    ? `${lyraBalance.formatted} LYRA`
    : 'Loading...';
  const formattedStkLyraBalance = stkLyraBalance
    ? `${stkLyraBalance.formatted} stkLYRA`
    : 'Loading...';

  const selectorOptionProps = {
    text: 'Which token would you like to deposit?',
    selectedOption: tokenSymbols[tokenIndex],
    options: tokenSymbols,
    onSelect: (tokenIndex: number) => dispatch(setTokenIndex(tokenIndex)),
    onNext: incrementActiveStep,
  };

  // const inputOptionProps = {
  //   text: 'How much would you like to deposit?',
  //   inputError: errorMsg,
  //   inputLabel: 'Amount',
  //   inputValue: amount,
  //   inputOnChange: ({ target: { value } }: { target: { value: string } }) =>
  //     dispatch(setAmount(value)),
  //   inputOnBlur: () => dispatch(setAmount()),
  //   // inputOnClick = { inputOnClick },
  //   // formHelperText={`Balance: ${
  //   //   balance ? balance.formatted : '0'
  //   // } ${tokenSymbol}`}
  //   // onBack={onBack}
  //   // onNext={() => {
  //   //   const _errorMsg = validateAmount(amount, balance.value);
  //   //   if (_errorMsg) {
  //   //     return dispatch(setErrorMsg(_errorMsg));
  //   //   }
  //   //   // Skip approval step if allowance is sufficient
  //   //   if (!needsApproval(amount, allowance)) {
  //   //     return dispatch(setActiveStep(activeStep + 2));
  //   //   }
  //   //   onNext();
  //   // }}
  // };

  //   useEffect(() => {
  //     if (
  //       address &&
  //       balance &&
  //       !needsApproval(amount, allowance.toString()) &&
  //       validateCallStaticDeposit(address, activeStep, amount, balance.value)
  //     ) {
  //       (async function () {
  //         const shares = await callStaticDeposit(tokenIndex, amount, address);
  //         dispatch(setReceive(shares));
  //       })();
  //     }
  //   }, [address, activeStep, amount, allowance, balance, tokenIndex, dispatch]);

  return (
    <DepositDrawer
      activeStep={activeStep}
      selectorOptionProps={selectorOptionProps}
      lyraBalance={formattedLyraBalance}
      stkLyraBalance={formattedStkLyraBalance}
    />
  );
};

export default memo(DepositDrawerContainer);
