import { memo, ReactNode } from 'react';
import { Stepper as MuiStepper } from '@mui/material';

const Stepper = ({
  children,
  activeStep,
}: {
  children: ReactNode;
  activeStep: number;
}) => (
  <MuiStepper
    activeStep={activeStep}
    orientation="vertical"
    sx={{
      '& .MuiStepConnector-line': {
        borderLeftColor: 'divider',
        borderLeftWidth: 2,
        ml: 1,
      },
    }}
  >
    {children}
  </MuiStepper>
);

export default memo(Stepper);
