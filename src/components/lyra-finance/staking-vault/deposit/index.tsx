import { memo, useState } from 'react';
import { useAccount } from 'wagmi';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import DepositDrawer from './deposit';
import SelectToken from './steps/select-token';
import InputAmount from './steps/input-amount';
import useFormattedBalance from './useFormattedBalance';
import useAllowance from './useAllowance';

const DepositDrawerContainer = ({
  open,
  close,
}: {
  open: boolean;
  close: any;
}) => {
  const [activeStep, setActiveStep] = useState(0);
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
      open={open}
      onClose={() => {
        setActiveStep(0);
        setSelectedTokenIndex(0);
        close();
      }}
      activeStep={activeStep}
      steps={[
        {
          title: 'Select Token',
          component: (
            <SelectToken
              selectedTokenIndex={selectedTokenIndex}
              onSelect={setSelectedTokenIndex}
              onNext={() => setActiveStep(1)}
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
              onBack={() => setActiveStep(0)}
              onNext={() => setActiveStep(2)}
            />
          ),
        },
      ]}
    />
  );
};

export default memo(DepositDrawerContainer);
