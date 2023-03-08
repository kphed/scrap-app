import { memo } from 'react';
import { Stack } from '@mui/material';
import StakingVault from './staking-vault';
import StakingLiquidity from './staking-liquidity';

const LyraFinance = ({ address }: { address: `0x${string}` | undefined }) => {
  return (
    <Stack
      spacing={4}
      sx={{ mt: 4 }}
    >
      <StakingVault address={address} />
      <StakingLiquidity />
    </Stack>
  );
};

export default memo(LyraFinance);
