import { memo, useState } from 'react';
import {
  Stack,
  FormControl,
  FormHelperText,
  TextField,
  Typography,
} from '@mui/material';
import StepperButtons from 'src/components/stepper/buttons';

const InputAmount = ({
  balance,
  onBack,
  onNext,
}: {
  balance: string;
  onBack: any;
  onNext: any;
}) => {
  const [amount, setAmount] = useState('0');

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
          label="Amount"
          value={amount}
          onChange={({ target: { value } }) => setAmount(value)}
          onClick={() => setAmount('0')}
          //   error={!!inputError}
          //   label={inputError || 'Amount'}
          //   onBlur={inputOnBlur}
        />
        <FormHelperText
          sx={{ mt: '8px' }}
        >{`Balance: ${balance}`}</FormHelperText>
      </FormControl>
      <StepperButtons
        onBack={onBack}
        onNext={onNext}
      />
    </Stack>
  );
};

export default memo(InputAmount);
