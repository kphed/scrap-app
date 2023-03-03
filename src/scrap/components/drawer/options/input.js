import { memo } from 'react';
import {
  Stack,
  FormControl,
  FormHelperText,
  TextField,
  Typography,
} from '@mui/material';
import StepperButtons from 'src/scrap/components/stepper/buttons';

const InputOption = ({
  text,
  inputError,
  inputLabel,
  inputValue,
  inputOnChange,
  inputOnClick,
  inputOnBlur,
  formHelperText,
  onBack,
  onNext,
}) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">{text}</Typography>
      </div>
      <FormControl>
        <TextField
          fullWidth
          min="0"
          type="number"
          autoComplete="off"
          error={!!inputError}
          label={inputError || inputLabel}
          value={inputValue}
          onChange={inputOnChange}
          onClick={inputOnClick}
          onBlur={inputOnBlur}
        />
        <FormHelperText sx={{ mt: '8px' }}>{formHelperText}</FormHelperText>
      </FormControl>
      <StepperButtons
        onBack={onBack}
        onNext={onNext}
      />
    </Stack>
  );
};

export default memo(InputOption);
