import { useSelector, useDispatch } from 'react-redux';
import depositSlice from 'src/scrap/store/reducers/deposit';
import { Stack, TextField, Typography } from '@mui/material';
import StepperButtons from '../buttons';

const { setAmount } = depositSlice.actions;

const InputAmount = ({ onBack, onNext }) => {
  const { token, amount } = useSelector(({ deposit }) => deposit);
  const dispatch = useDispatch();

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          How much would you like to deposit?
        </Typography>
      </div>
      <Stack spacing={3}>
        <TextField
          fullWidth
          type="tel"
          label={`${token || 'Token'} Amount`}
          placeholder={amount}
          onChange={({ target }) => {
            dispatch(setAmount(target.value));
          }}
        />
      </Stack>
      <StepperButtons
        onBack={onBack}
        onNext={onNext}
      />
    </Stack>
  );
};

export default InputAmount;
