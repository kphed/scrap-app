import { memo } from 'react';
import { Stack } from '@mui/material';
import LyraFinanceStakingVaultContainer from '../containers/lyraFinanceStakingVault';
import LyraFinanceStakingLiquidityContainer from '../containers/lyraFinanceStakingLiquidity';

const LyraFinance = ({ address }: { address: `0x${string}` | undefined }) => {
  return (
    <Stack
      spacing={4}
      sx={{ mt: 4 }}
    >
      <LyraFinanceStakingVaultContainer address={address} />
      <LyraFinanceStakingLiquidityContainer />
    </Stack>
  );
};

export default memo(LyraFinance);
