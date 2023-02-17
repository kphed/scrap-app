import { Stack, TextField, Typography } from '@mui/material';
import StepperButtons from './stepper-buttons';

const StepperInput = ({ text, onBack, onNext }: any) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">{text}</Typography>
      </div>
      <Stack spacing={3}>
        <TextField
          fullWidth
          label="Amount"
          placeholder="0"
        />
      </Stack>
      <StepperButtons
        onBack={onBack}
        onNext={onNext}
      />
    </Stack>
  );
};

export default StepperInput;
