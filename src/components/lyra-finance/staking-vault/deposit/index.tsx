import { memo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import depositSlice from 'src/store/deposit';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import DepositDrawer from './deposit';
import SelectToken from './steps/select-token';
import InputAmount from './steps/input-amount';
import useFormattedBalance from './useFormattedBalance';
import useAllowance from './useAllowance';

const { close, selectTokenNext, inputAmountNext, inputAmountBack } =
  depositSlice.actions;

const DepositDrawerContainer = () => {
  const { activeStep, isOpen } = useSelector((state: any) => state.deposit);
  const dispatch = useDispatch();
  const [selectedTokenIndex, setSelectedTokenIndex] = useState(0);
  const lyraBalance = useFormattedBalance(lyra.address as `0x${string}`);
  const stkLyraBalance = useFormattedBalance(stkLyra.address as `0x${string}`);
  const stkLyraAllowance = useAllowance(
    stkLyra.address as `0x${string}`,
    wsLyraVault.address as `0x${string}`
  );
  const lyraAllowance = useAllowance(
    lyra.address as `0x${string}`,
    wsLyraVault.address as `0x${string}`
  );
  const formattedStkLyraBalance = stkLyraBalance
    ? `${stkLyraBalance} stkLYRA`
    : 'Loading...';
  const formattedLyraBalance = lyraBalance
    ? `${lyraBalance} LYRA`
    : 'Loading...';

  return (
    <DepositDrawer
      open={isOpen}
      onClose={() => dispatch(close())}
      activeStep={activeStep}
      steps={[
        {
          title: 'Select Token',
          component: (
            <SelectToken
              selectedTokenIndex={selectedTokenIndex}
              onSelect={setSelectedTokenIndex}
              onNext={() => dispatch(selectTokenNext())}
            />
          ),
        },
        {
          title: 'Input Amount',
          component: (
            <InputAmount
              balance={
                selectedTokenIndex === 0
                  ? formattedStkLyraBalance
                  : formattedLyraBalance
              }
              onBack={() => dispatch(inputAmountBack())}
              onNext={() => dispatch(inputAmountNext())}
            />
          ),
        },
      ]}
    />
  );
};

export default memo(DepositDrawerContainer);
