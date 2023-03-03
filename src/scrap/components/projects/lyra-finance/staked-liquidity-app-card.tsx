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
import LiquidIcon from 'public/icons/liquid.png';
import ProviderIcon from 'public/icons/provider.png';
import PoolTokensIcon from 'public/icons/pool-tokens.png';
import ExchangeIcon from 'public/icons/exchange.png';
import CardOption from '../card-option';

const styles = {
  cardHeader: { paddingBottom: 0 },
  cardHeaderIcon: { bgcolor: 'success.main' },
  cardContent: { paddingTop: 0 },
  cardOptions: { mt: 3, mb: 3 },
  button: { borderRadius: 8, width: 108, height: 42.5 },
};

const StakedLiquidityAppCard = ({
  poolLyraBalance,
  poolWsLyraBalance,
  lyraToWsLyraExchangeRate,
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
            src={LiquidIcon}
            height={27.5}
            width={27.5}
            alt="Staked Liquidity"
          />
        </Avatar>
      }
      titleTypographyProps={{
        sx: { fontSize: '18px', fontWeight: 600, paddingBottom: '2px' },
      }}
      title="Staked Liquidity"
      subheader="Exchange your wsLYRA (Robo Vault tokens) for LYRA without waiting the 14-day stkLYRA unstaking period."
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
                src={ProviderIcon}
                height={24}
                width={24}
                alt="Provider icon"
              />
            }
          />
          <CardOption
            title="Pool Tokens"
            subtitle={`${poolLyraBalance} LYRA / ${poolWsLyraBalance} wsLYRA`}
            icon={
              <Image
                src={PoolTokensIcon}
                height={24}
                width={24}
                alt="Pool Tokens icon"
              />
            }
          />
          <CardOption
            title="Exchange Rate"
            subtitle={`1 LYRA <=> ${lyraToWsLyraExchangeRate} wsLYRA`}
            icon={
              <Image
                src={ExchangeIcon}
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

export default StakedLiquidityAppCard;
