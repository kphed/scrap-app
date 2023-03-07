import { memo } from 'react';
import { Stepper } from '@mui/material';

const MainStepper = ({ children, activeStep }) => (
  <Stepper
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
  </Stepper>
);

export default memo(MainStepper);
