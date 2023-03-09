import { memo, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useBalance, useContractRead } from 'wagmi';
import { BigNumber } from 'bignumber.js';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import erc20Abi from '../../../../contracts/abi/erc20.json';
import DepositDrawer from './deposit-drawer';
import SelectToken from './steps/select-token';
import InputAmount from './steps/input-amount';

const DepositDrawerContainer = ({
  open,
  close,
  address,
}: {
  open: boolean;
  close: any;
  address: `0x${string}`;
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedTokenIndex, setSelectedTokenIndex] = useState(0);
  const { data: stkLyraBalance } = useBalance({
    address,
    token: stkLyra.address,
  });
  const { data: lyraBalance } = useBalance({
    address,
    token: lyra.address,
  });
  const { data: stkLyraAllowance }: { data: ethers.BigNumber | undefined } =
    useContractRead({
      address: stkLyra.address,
      abi: erc20Abi,
      functionName: 'allowance',
      args: [address, wsLyraVault.address],
    });
  const { data: lyraAllowance }: { data: ethers.BigNumber | undefined } =
    useContractRead({
      address: lyra.address,
      abi: erc20Abi,
      functionName: 'allowance',
      args: [address, wsLyraVault.address],
    });
  const formattedStkLyraBalance = stkLyraBalance
    ? `${new BigNumber(stkLyraBalance.value.toString())
        .dividedBy(1e18)
        .toFixed(18)} stkLYRA`
    : 'Loading...';
  const formattedLyraBalance = lyraBalance
    ? `${new BigNumber(lyraBalance.value.toString())
        .dividedBy(1e18)
        .toFixed(18)} LYRA`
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
