import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAccount } from 'wagmi';
import { Stack, Typography, Button, SvgIcon } from '@mui/material';
import { BigNumber } from 'bignumber.js';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import contracts from 'src/scrap/contracts';
import depositSlice from 'src/scrap/store/reducers/deposit';

const { STK_LYRA_TOKEN, LYRA_TOKEN } = contracts.INIT_LYRA_FINANCE();
const contractMethods = {
  stkLYRA: {
    ALLOWANCE: STK_LYRA_TOKEN.METHODS.ALLOWANCE,
  },
  LYRA: {
    ALLOWANCE: LYRA_TOKEN.METHODS.ALLOWANCE,
  },
};
const { setAllowance } = depositSlice.actions;

const Approve = ({ onBack, onNext }) => {
  const { address } = useAccount();
  const { token, amount, allowances } = useSelector(({ deposit }) => deposit);
  const dispatch = useDispatch();

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          Approve Robo Vault to deposit your tokens
        </Typography>
      </div>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        <Button
          onClick={onNext}
          variant="contained"
          style={{ height: '40px', width: '125px' }}
        >
          Approve
        </Button>
        {onBack ? (
          <Button
            color="inherit"
            onClick={onBack}
          >
            Back
          </Button>
        ) : null}
      </Stack>
    </Stack>
  );
};

export default Approve;
