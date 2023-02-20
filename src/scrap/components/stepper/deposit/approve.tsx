import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useAccount } from 'wagmi';
import { Stack, Typography } from '@mui/material';
import contracts from 'src/scrap/contracts';
import StepperButtons from '../buttons';

const { STK_LYRA_TOKEN, LYRA_TOKEN } = contracts.INIT_LYRA_FINANCE();
const contractMethods = {
  stkLYRA: {
    ALLOWANCE: STK_LYRA_TOKEN.METHODS.ALLOWANCE,
  },
  LYRA: {
    ALLOWANCE: LYRA_TOKEN.METHODS.ALLOWANCE,
  },
};

const Approve = ({ onBack, onNext }) => {
  const { token, amount } = useSelector(({ deposit }) => deposit);
  const { address } = useAccount();

  useEffect(() => {
    if (address && token) {
      contractMethods[token].ALLOWANCE(address).then((allowance) => {
        console.log(allowance);
      });
    }
  }, [address, token]);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          Approve Robo Vault to deposit your tokens
        </Typography>
      </div>
      <StepperButtons
        onBack={onBack}
        onNext={onNext}
      />
    </Stack>
  );
};

export default Approve;
