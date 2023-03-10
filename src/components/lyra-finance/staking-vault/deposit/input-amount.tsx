import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  useAccount,
  useContractRead,
  usePrepareContractWrite,
  useContractWrite,
} from 'wagmi';
import { ethers } from 'ethers';
import {
  Stack,
  FormControl,
  TextField,
  Typography,
  Button,
  SvgIcon,
} from '@mui/material';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import {
  requireApproval,
  validateInputAmount,
} from 'src/utils/contractNumbers';
import depositSlice from 'src/store/deposit';
import depositInputAmountSlice from 'src/store/deposit/inputAmount';
import { lyra, stkLyra, wsLyraVault } from 'src/contracts/lyraFinance';
import erc20Abi from 'src/contracts/abi/erc20.json';

const { inputAmountNext, inputAmountBack } = depositSlice.actions;
const { setValue } = depositInputAmountSlice.actions;

const Approve = ({ token }: { token: `0x${string}` }) => {
  const { config } = usePrepareContractWrite({
    address: token,
    abi: erc20Abi,
    functionName: 'approve',
    args: [wsLyraVault.address, ethers.constants.MaxUint256],
  });
  const { write } = useContractWrite(config);

  return (
    <Button
      color="primary"
      variant="contained"
      style={{ height: 40, width: 125 }}
      onClick={write}
    >
      Approve
    </Button>
  );
};

const InputAmount = ({ balances }: { balances: any[] }) => {
  const { address } = useAccount();
  const dispatch = useDispatch();
  const { value, tokens, tokenIndex } = useSelector((state: any) => ({
    ...state.depositInputAmount,
    ...state.depositSelectToken,
  }));
  const balance = balances[tokenIndex];
  const token = tokenIndex === 0 ? stkLyra.address : lyra.address;
  const { data } = useContractRead({
    address: token as `0x${string}`,
    abi: erc20Abi,
    functionName: 'allowance',
    args: [address, wsLyraVault.address],
    watch: true,
  });
  const showApprove = requireApproval(value, data ? data.toString() : '0');
  const error = validateInputAmount(value, balance.value);
  const label = error ? 'Error' : 'Amount';
  const helperText =
    error || `Balance: ${balance.formatted} ${tokens[tokenIndex]}`;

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
          type="number"
          autoComplete="off"
          inputProps={{ min: 0 }}
          value={value}
          error={!!error}
          label={label}
          helperText={helperText}
          onChange={({ target: { value } }) => dispatch(setValue(value))}
        />
      </FormControl>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        {showApprove ? (
          <Approve token={token as `0x${string}`} />
        ) : (
          <Button
            endIcon={
              <SvgIcon>
                <ArrowRightIcon />
              </SvgIcon>
            }
            disabled={error || value === ''}
            color="primary"
            variant="contained"
            style={{ height: 40, width: 125 }}
            onClick={() => dispatch(inputAmountNext())}
          >
            Continue
          </Button>
        )}
        <Button
          color="primary"
          variant="outlined"
          onClick={() => dispatch(inputAmountBack())}
        >
          Back
        </Button>
      </Stack>
    </Stack>
  );
};

export default memo(InputAmount);
