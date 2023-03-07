import { Stack } from '@mui/material';
import LyraFinanceStakingVaultContainer from './lyraFinanceStakingVault';
import LyraFinanceStakingLiquidityContainer from './lyraFinanceStakingLiquidity';

const LyraFinanceContainer = ({
  address,
}: {
  address: `0x${string}` | undefined;
}) => {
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

export default LyraFinanceContainer;
