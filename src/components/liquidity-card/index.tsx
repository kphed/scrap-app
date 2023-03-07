import { memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Stack,
  Divider,
  Button,
} from '@mui/material';
import CardOption from '../card/option';

const styles = {
  cardHeader: { paddingBottom: 0 },
  cardHeaderIcon: { bgcolor: 'success.main' },
  cardHeaderTitleTypographyProps: {
    fontSize: '18px',
    fontWeight: 600,
    paddingBottom: '2px',
  },
  cardContent: { paddingTop: 0 },
  cardOptions: { mt: 3, mb: 3 },
  button: { borderRadius: 8, width: 108, height: 42.5 },
};

const LiquidityCard = ({
  tokenOneBalance,
  tokenTwoBalance,
  tokenExchangeRate,
}: {
  tokenOneBalance: string;
  tokenTwoBalance: string;
  tokenExchangeRate: string;
}) => (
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
        sx: styles.cardHeaderTitleTypographyProps,
      }}
      title="Lyra Finance: Staking Liquidity"
      subheader="Our Curve pool allows you to convert your wsLYRA into LYRA without waiting the 14-day stkLYRA unstaking period."
    />
    <CardContent style={styles.cardContent}>
      <Card
        variant="outlined"
        sx={styles.cardOptions}
      >
        <Stack divider={<Divider />}>
          <CardOption
            title="Platform"
            subtitle="Curve Finance"
            icon={
              <Image
                src="/icons/provider.png"
                height={24}
                width={24}
                alt="Provider icon"
              />
            }
          />
          <CardOption
            title="Pool Tokens"
            subtitle={`${tokenOneBalance} LYRA / ${tokenTwoBalance} wsLYRA`}
            icon={
              <Image
                src="/icons/pool-tokens.png"
                height={24}
                width={24}
                alt="Pool Tokens icon"
              />
            }
          />
          <CardOption
            title="Exchange Rate"
            subtitle={`1 LYRA <=> ${tokenExchangeRate} wsLYRA`}
            icon={
              <Image
                src="/icons/exchange.png"
                height={24}
                width={24}
                alt="Exchange icon"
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
        <Button
          color="primary"
          component={Link}
          style={styles.button}
          href="https://curve.fi/#/ethereum/pools/factory-crypto-211/swap/"
          variant="contained"
          target="_blank"
          rel="noreferrer noopener"
        >
          Swap
        </Button>
      </Stack>
    </CardContent>
  </Card>
);

export default memo(LiquidityCard);
