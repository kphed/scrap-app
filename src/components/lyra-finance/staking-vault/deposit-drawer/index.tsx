import { memo, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useBalance, useContractRead } from 'wagmi';
import { lyra, stkLyra, wsLyraVault } from '../../../../contracts/lyraFinance';
import erc20Abi from '../../../../contracts/abi/erc20.json';
import DepositDrawer from './deposit-drawer';
import SelectToken from './steps/select-token';

const DepositDrawerContainer = ({
  open,
  onClose,
  address,
}: {
  open: boolean;
  onClose: any;
  address: `0x${string}`;
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedTokenIndex, setSelectedTokenIndex] = useState(0);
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

  return (
    <DepositDrawer
      open={open}
      onClose={onClose}
      activeStep={activeStep}
    >
      <SelectToken
        selectedTokenIndex={selectedTokenIndex}
        onSelect={setSelectedTokenIndex}
        onNext={null}
      />
      <SelectToken
        selectedTokenIndex={selectedTokenIndex}
        onSelect={setSelectedTokenIndex}
        onNext={null}
      />
    </DepositDrawer>
  );
};

export default memo(DepositDrawerContainer);
