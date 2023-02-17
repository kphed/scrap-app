import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import { Button, Stack, SvgIcon } from '@mui/material';

const StepperButtons = ({
  onBack,
  onNext,
  backText = 'Back',
  nextText = 'Continue',
  showNextIcon = true,
}: any) => {
  return (
    <Stack
      alignItems="center"
      direction="row"
      spacing={2}
    >
      <Button
        endIcon={
          showNextIcon ? (
            <SvgIcon>
              <ArrowRightIcon />
            </SvgIcon>
          ) : null
        }
        onClick={onNext}
        variant="contained"
        style={{ height: '40px', width: '125px' }}
      >
        {nextText}
      </Button>
      {onBack ? (
        <Button
          color="inherit"
          onClick={onBack}
        >
          {backText}
        </Button>
      ) : null}
    </Stack>
  );
};

export default StepperButtons;
