import { memo } from 'react';
import { Stack } from '@mui/material';
import StakingVault from './staking-vault';
import StakingLiquidity from './staking-liquidity';

const LyraFinance = () => (
  <Stack
    spacing={4}
    sx={{ mt: 4 }}
  >
    <StakingVault />
    <StakingLiquidity />
  </Stack>
);

export default memo(LyraFinance);
