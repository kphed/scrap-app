import { memo, useState } from 'react';
import { BigNumber } from 'bignumber.js';
import { useBalance } from 'wagmi';
import { stkLyra, wsLyraVault } from '../../../contracts/lyraFinance';
import StakingVault from './staking-vault';
import DepositDrawer from './deposit';
import useBoostedRewardRate from './useBoostedRewardRate';

const StakingVaultContainer = ({
  address,
}: {
  address: `0x${string}` | undefined;
}) => {
  const [depositDrawerOpen, setDepositDrawerOpen] = useState(false);
  const boostedRewardRate = useBoostedRewardRate();
  const { data: totalDeposits } = useBalance({
    address: wsLyraVault.address as `0x${string}`,
    token: stkLyra.address as `0x${string}`,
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
          close={() => setDepositDrawerOpen(false)}
          address={address}
        />
      )}
    </>
  );
};

export default memo(StakingVaultContainer);
