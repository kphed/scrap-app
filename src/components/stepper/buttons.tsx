import { memo } from 'react';
import { Button, Stack, SvgIcon } from '@mui/material';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';

const Buttons = ({
  onBack,
  onNext,
  backText = 'Back',
  nextText = 'Continue',
  showNextIcon = true,
  backColor = 'info',
  nextColor = 'primary',
  backVariant = 'text',
  nextVariant = 'contained',
}: {
  onBack: any;
  onNext: any;
  backText: string;
  nextText: string;
  showNextIcon: boolean;
  backColor: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  nextColor: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
  backVariant?: 'contained' | 'text' | 'outlined';
  nextVariant?: 'contained' | 'text' | 'outlined';
}) => (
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
        style={{ height: 40, width: 125 }}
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

export default memo(Buttons);
