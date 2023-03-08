import { memo, useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { BigNumber } from 'bignumber.js';
import { useBalance } from 'wagmi';
import {
  getBoostedRewardRate,
  stkLyra,
  wsLyraVault,
} from '../contracts/lyraFinance';
import drawerSlice from '../store/reducers/drawer';
import VaultCard from '../components/vault-card';
import Drawer from './drawer';

const LyraFinanceStakingVaultContainer = ({
  address,
}: {
  address: `0x${string}` | undefined;
}) => {
  const dispatch = useDispatch();
  const [boostedRewardRate, setBoostedRewardRate] = useState('0');
  const { data: totalDeposits } = useBalance({
    address: wsLyraVault.address,
    token: stkLyra.address,
  });
  const formattedTotalDeposits = totalDeposits
    ? `${new BigNumber(totalDeposits.value.toString())
        .dividedBy(1e18)
        .toFormat(0)} stkLYRA`
    : 'Loading...';
  const openDepositDrawer = () =>
    dispatch(
      drawerSlice.actions.setDrawer({
        project: 'lyraFinance',
        app: 'vault',
        action: 'deposit',
      })
    );
  const openRedeemDrawer = () =>
    dispatch(
      drawerSlice.actions.setDrawer({
        project: 'lyraFinance',
        app: 'vault',
        action: 'redeem',
      })
    );

  useEffect(() => {
    if (boostedRewardRate === '0') {
      (async () => {
        setBoostedRewardRate(await getBoostedRewardRate());
      })();
    }
  }, [boostedRewardRate, setBoostedRewardRate]);

  return (
    <>
      <VaultCard
        address={address}
        totalDeposits={formattedTotalDeposits}
        boostedRewardRate={boostedRewardRate}
        openDepositDrawer={openDepositDrawer}
        openRedeemDrawer={openRedeemDrawer}
      />
      {!!address && <Drawer address={address} />}
    </>
  );
};

export default memo(LyraFinanceStakingVaultContainer);
