import { memo, useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Stack,
  Divider,
} from '@mui/material';
import { getLyraStakingApy } from 'src/contracts/projects/lyra-finance';
import CardOption from '../card/option';
import CardButton from '../card/button';

const styles = {
  cardHeader: { paddingBottom: 0 },
  cardHeaderIcon: { bgcolor: 'success.main' },
  cardContent: { paddingTop: 0 },
  cardOptions: { mt: 3, mb: 3 },
};

const VaultCard = ({
  address,
  totalDeposits,
  openDepositDrawer,
  openRedeemDrawer,
}: {
  address: `0x${string}` | undefined;
  totalDeposits: string;
  openDepositDrawer: () => void;
  openRedeemDrawer: () => void;
}) => {
  const [rewardRate, setRewardRate] = useState(0);

  useEffect(() => {
    if (!rewardRate) {
      (async () => {
        setRewardRate(await getLyraStakingApy());
      })();
    }
  }, [rewardRate]);

  return (
    <Card>
      <CardHeader
        style={styles.cardHeader}
        avatar={
          <Avatar
            variant="rounded"
            sx={styles.cardHeaderIcon}
          >
            <Image
              src="/logos/lyra-finance-white.png"
              height={35}
              width={35}
              alt="Lyra Finance logo"
            />
          </Avatar>
        }
        titleTypographyProps={{
          sx: { fontSize: '18px', fontWeight: 600, paddingBottom: '2px' },
        }}
        title="Lyra Finance: Staking Vault"
        subheader="Our vault increases your stkLYRA reward rate by automatically claiming rewards and compounding the principal daily."
      />
      <CardContent style={styles.cardContent}>
        <Card
          variant="outlined"
          sx={styles.cardOptions}
        >
          <Stack divider={<Divider />}>
            <CardOption
              title="Contract Audit Status"
              subtitle="Pending"
              icon={
                <Image
                  src="/icons/shield.png"
                  height={24}
                  width={24}
                  alt="Shield icon"
                />
              }
            />
            <CardOption
              title="Boosted Reward Rate"
              subtitle={`${rewardRate}% APR`}
              icon={
                <Image
                  src="/icons/rewards.png"
                  height={24}
                  width={24}
                  alt="Rewards icon"
                />
              }
            />
            <CardOption
              title="Total Deposits"
              subtitle={`${totalDeposits} stkLYRA`}
              icon={
                <Image
                  src="/icons/deposits.png"
                  height={24}
                  width={24}
                  alt="Deposits icon"
                />
              }
            />
          </Stack>
        </Card>
        <Stack
          direction="row"
          justifyContent="end"
          spacing={1.5}
        >
          <CardButton
            text="Deposit"
            color="primary"
            variant="contained"
            action={openDepositDrawer}
            disabled={!address}
          />
          <CardButton
            text="Redeem"
            color="primary"
            variant="outlined"
            action={openRedeemDrawer}
            disabled={!address}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default memo(VaultCard);
