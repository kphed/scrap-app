import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import { Button, Stack, SvgIcon, TextField, Typography } from '@mui/material';

const InputAmount = ({ onBack, onNext, ...other }) => {
  return (
    <Stack
      spacing={3}
      {...other}
    >
      <div>
        <Typography variant="h6">How much do you want to withdraw?</Typography>
      </div>
      <Stack spacing={3}>
        <TextField
          fullWidth
          label="Amount"
          name="jobTitle"
          placeholder="0"
        />
      </Stack>
      <Stack
        alignItems="center"
        direction="row"
        spacing={2}
      >
        <Button
          endIcon={
            <SvgIcon>
              <ArrowRightIcon />
            </SvgIcon>
          }
          onClick={onNext}
          variant="contained"
          style={{ height: '40px', width: '125px' }}
        >
          Continue
        </Button>
        <Button
          color="inherit"
          onClick={onBack}
        >
          Back
        </Button>
      </Stack>
    </Stack>
  );
};

export default InputAmount;
