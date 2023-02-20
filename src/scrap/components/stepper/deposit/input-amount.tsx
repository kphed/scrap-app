import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useAccount } from 'wagmi';
import {
  Stack,
  FormControl,
  FormHelperText,
  TextField,
  Typography,
} from '@mui/material';
import { BigNumber } from 'bignumber.js';
import depositSlice from 'src/scrap/store/reducers/deposit';
import contracts from 'src/scrap/contracts';
import StepperButtons from '../buttons';

const { STK_LYRA_TOKEN, LYRA_TOKEN } = contracts.INIT_LYRA_FINANCE();
const contractMethods = {
  stkLYRA: {
    ALLOWANCE: STK_LYRA_TOKEN.METHODS.ALLOWANCE,
    BALANCE_OF: STK_LYRA_TOKEN.METHODS.BALANCE_OF,
  },
  LYRA: {
    ALLOWANCE: LYRA_TOKEN.METHODS.ALLOWANCE,
    BALANCE_OF: STK_LYRA_TOKEN.METHODS.BALANCE_OF,
  },
};
const { setAmount, setAmountError, setBalance } = depositSlice.actions;

const InputAmount = ({ onBack, onNext }) => {
  const { address } = useAccount();
  const { token, amount, balances, amountError } = useSelector(
    ({ deposit }) => deposit
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (!balances[token]) {
      contractMethods[token].BALANCE_OF(address).then((balance) =>
        dispatch(
          setBalance({
            token,
            balance: balance.dividedBy('1e18').toFixed(6),
          })
        )
      );
    }
  }, [balances]);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          How much would you like to deposit?
        </Typography>
      </div>
      <FormControl>
        <TextField
          fullWidth
          autoComplete="off"
          error={!!amountError}
          type="tel"
          label={amountError || 'Deposit amount'}
          value={amount}
          onChange={({ target }) => {
            dispatch(setAmount(target.value));
          }}
          onClick={() => amountError && dispatch(setAmountError(''))}
        />
        <FormHelperText sx={{ mt: '8px' }}>
          {`Balance: ${balances[token] || 0} ${token}`}
        </FormHelperText>
      </FormControl>
      <StepperButtons
        onBack={onBack}
        onNext={() => {
          const amountBN = new BigNumber(amount);

          if (!amount || amountBN.isZero()) {
            return dispatch(setAmountError('Amount is required'));
          }

          if (amountBN.isGreaterThan(balances[token])) {
            return dispatch(setAmountError('Insufficient balance'));
          }

          onNext();
        }}
      />
    </Stack>
  );
};

export default InputAmount;
