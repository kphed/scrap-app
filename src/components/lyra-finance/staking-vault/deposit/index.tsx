import { memo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import depositSlice from 'src/store/deposit';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import DepositDrawer from './deposit';
import SelectToken from './select-token';
import InputAmount from './input-amount';
import useBalance from './useBalance';

const { close, inputAmountNext, inputAmountBack } = depositSlice.actions;

const DepositDrawerContainer = () => {
  const { activeStep, isOpen } = useSelector((state: any) => state.deposit);
  const dispatch = useDispatch();
  const stkLyraBalance = useBalance(stkLyra.address as `0x${string}`);
  const lyraBalance = useBalance(lyra.address as `0x${string}`);

  return (
    <DepositDrawer
      open={isOpen}
      onClose={() => dispatch(close())}
      activeStep={activeStep}
      steps={[
        {
          title: 'Select Token',
          component: <SelectToken />,
        },
        {
          title: 'Input Amount',
          component: <InputAmount balances={[stkLyraBalance, lyraBalance]} />,
        },
      ]}
    />
  );
};

export default memo(DepositDrawerContainer);
