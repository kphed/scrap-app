import { useCallback, useState } from 'react';
import CheckIcon from '@untitled-ui/icons-react/build/esm/Check';
import {
  Avatar,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  SvgIcon,
  Typography,
} from '@mui/material';
import { JobPreview } from '../../../sections/dashboard/jobs/job-preview';

const StepIcon = ({ active, completed, icon }) => {
  return (
    <Avatar
      sx={{
        height: 40,
        width: 40,
        ...((active || completed) && {
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
        }),
      }}
      variant="rounded"
    >
      {completed ? (
        <SvgIcon>
          <CheckIcon />
        </SvgIcon>
      ) : (
        icon
      )}
    </Avatar>
  );
};

const MainStepper = ({ steps }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [complete, setComplete] = useState(false);
  const handleNext = useCallback(() => {
    setActiveStep((prevState) => prevState + 1);
  }, []);
  const handleBack = useCallback(() => {
    setActiveStep((prevState) => prevState - 1);
  }, []);
  const handleComplete = useCallback(() => {
    setComplete(true);
  }, []);

  if (complete) {
    return <JobPreview />;
  }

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
      {steps.map((step, index) => {
        const isCurrentStep = activeStep === index;

        return (
          <Step key={step.label}>
            <StepLabel StepIconComponent={StepIcon}>
              <Typography
                sx={{ ml: 2 }}
                variant="overline"
              >
                {step.label}
              </Typography>
            </StepLabel>
            <StepContent
              sx={{
                borderLeftColor: 'divider',
                borderLeftWidth: 2,
                ml: '20px',
                ...(isCurrentStep && {
                  py: 4,
                }),
              }}
            >
              {
                <step.content
                  onBack={handleBack}
                  onNext={handleNext}
                />
              }
            </StepContent>
          </Step>
        );
      })}
    </Stepper>
  );
};

export default MainStepper;
