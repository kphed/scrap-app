import { Button, Stack, SvgIcon } from '@mui/material';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';

const StepperButtons = ({
  onBack,
  onNext,
  backText = 'Back',
  nextText = 'Continue',
  backVariant = null,
  nextVariant = 'contained',
  backColor = 'inherit',
  nextColor = 'primary',
  showNextIcon = true,
}: any) => {
  return (
    <Stack
      alignItems="center"
      direction="row"
      spacing={2}
    >
      {onNext ? (
        <Button
          endIcon={
            showNextIcon ? (
              <SvgIcon>
                <ArrowRightIcon />
              </SvgIcon>
            ) : null
          }
          color={nextColor}
          onClick={onNext}
          variant={nextVariant}
          style={{ height: '40px', width: '125px' }}
        >
          {nextText}
        </Button>
      ) : null}
      {onBack ? (
        <Button
          color={backColor}
          variant={backVariant}
          onClick={onBack}
        >
          {backText}
        </Button>
      ) : null}
    </Stack>
  );
};

export default StepperButtons;
