import { useAccount } from 'wagmi';
import Image from 'next/image';
import {
  Card,
  CardHeader,
  CardContent,
  Avatar,
  Stack,
  Divider,
} from '@mui/material';
import AnnotationCheckIcon from '@untitled-ui/icons-react/build/esm/ShieldZap';
import BarChartSquare02Icon from '@untitled-ui/icons-react/build/esm/BankNote01';
import HeartIcon from '@untitled-ui/icons-react/build/esm/Heart';
import CardOption from '../card-option';
import CardButton from '../card-button';

const styles = {
  cardHeader: { paddingBottom: 0 },
  cardHeaderIcon: { bgcolor: 'success.main' },
  cardContent: { paddingTop: 0 },
  cardOptions: { mt: 3, mb: 3 },
};

const RoboVaultAppCard = () => {
  const { address } = useAccount();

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
              src="/icons/robo.svg"
              height={27.5}
              width={27.5}
              alt="Robo Vault icon"
            />
          </Avatar>
        }
        title="Robo Vault"
        subheader="Deposit stkLYRA or LYRA into the Robo Vault for wsLYRA, which automatically maximizes your rewards."
      />
      <CardContent style={styles.cardContent}>
        <Card
          variant="outlined"
          sx={styles.cardOptions}
        >
          <Stack divider={<Divider />}>
            <CardOption
              title="Audit Status"
              subtitle="In-Progress"
              icon={<AnnotationCheckIcon />}
            />
            <CardOption
              title="Reward Rate"
              subtitle="0% APY"
              icon={<BarChartSquare02Icon />}
            />
            <CardOption
              title="Total Deposits"
              subtitle="0 stkLYRA"
              icon={<HeartIcon />}
            />
          </Stack>
        </Card>
        <Stack
          direction="row"
          justifyContent="end"
          spacing={1}
        >
          <CardButton
            text="Deposit"
            color="primary"
            variant="contained"
            action={null}
            disabled={!address}
          />
          <CardButton
            text="Redeem"
            color="primary"
            variant="outlined"
            action={null}
            disabled={!address}
          />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default RoboVaultAppCard;
