import { useCallback, useMemo, useState } from 'react';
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
import DepositStep1 from './deposit-step-1';
import DepositStep2 from './deposit-step-2';
import DepositStep3 from './deposit-step-3';
import { JobPreview } from '../../sections/dashboard/jobs/job-preview';

const StepIcon = (props) => {
  const { active, completed, icon } = props;

  const highlight = active || completed;

  return (
    <Avatar
      sx={{
        height: 40,
        width: 40,
        ...(highlight && {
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

const JobCreateForm = () => {
  const [activeStep, setActiveStep] = useState(1);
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

  const steps = useMemo(() => {
    return [
      {
        label: 'SELECT TOKEN',
        content: (
          <DepositStep1
            onBack={handleBack}
            onNext={handleNext}
          />
        ),
      },
      {
        label: 'INPUT AMOUNT',
        content: (
          <DepositStep2
            onBack={handleBack}
            onNext={handleNext}
          />
        ),
      },
      {
        label: 'CONFIRM DEPOSIT',
        content: (
          <DepositStep3
            onBack={handleBack}
            onNext={handleComplete}
          />
        ),
      },
    ];
  }, [handleBack, handleNext, handleComplete]);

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
              {step.content}
            </StepContent>
          </Step>
        );
      })}
    </Stepper>
  );
};

export default JobCreateForm;
