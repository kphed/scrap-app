import { Stepper } from '@mui/material';

const MainStepper = ({ children, activeStep }) => {
  return (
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
};

export default MainStepper;
