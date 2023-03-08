import { memo, useState, useEffect } from 'react';
import { BigNumber } from 'bignumber.js';
import { useBalance } from 'wagmi';
import {
  getBoostedRewardRate,
  stkLyra,
  wsLyraVault,
} from '../../../contracts/lyraFinance';
import StakingVault from './staking-vault';
import DepositDrawer from './deposit-drawer';

const useBoostedRewardRate = () => {
  const [boostedRewardRate, setBoostedRewardRate] = useState('0');

  useEffect(() => {
    if (boostedRewardRate === '0') {
      (async () => {
        setBoostedRewardRate(await getBoostedRewardRate());
      })();
    }
  }, [boostedRewardRate, setBoostedRewardRate]);

  return boostedRewardRate;
};

const StakingVaultContainer = ({
  address,
}: {
  address: `0x${string}` | undefined;
}) => {
  const [depositDrawerOpen, setDepositDrawerOpen] = useState(false);
  const boostedRewardRate = useBoostedRewardRate();
  const { data: totalDeposits } = useBalance({
    address: wsLyraVault.address,
    token: stkLyra.address,
  });
  const formattedTotalDeposits = totalDeposits
    ? `${new BigNumber(totalDeposits.value.toString())
        .dividedBy(1e18)
        .toFormat(0)} stkLYRA`
    : 'Loading...';

  return (
    <>
      <StakingVault
        address={address}
        totalDeposits={formattedTotalDeposits}
        boostedRewardRate={boostedRewardRate}
        openDepositDrawer={() => setDepositDrawerOpen(true)}
        openRedeemDrawer={() => {}}
      />
      {!!address && (
        <DepositDrawer
          open={depositDrawerOpen}
          onClose={() => setDepositDrawerOpen(false)}
          address={address}
        />
      )}
    </>
  );
};

export default memo(StakingVaultContainer);
