import { useCallback, useState } from 'react';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import Stepper from '../index';
import StepIcon from '../step-icon';
import SelectToken from './select-token';
import InputAmount from './input-amount';
import Approve from './approve';
import ConfirmDeposit from './confirm-deposit';
import { depositContents } from 'src/scrap/data/drawer';

const steps = [
  {
    label: 'SELECT TOKEN',
    content: SelectToken,
  },
  {
    label: 'INPUT AMOUNT',
    content: InputAmount,
  },
  {
    label: 'APPROVE VAULT',
    content: Approve,
  },
  {
    label: 'CONFIRM DEPOSIT',
    content: ConfirmDeposit,
  },
];

const DepositStepper = ({ project, app }) => {
  const [activeStep, setActiveStep] = useState(0);
  const handleNext = (step) => {
    if (typeof step === 'number') {
      return setActiveStep(step);
    }

    setActiveStep((prevState) => prevState + 1);
  };
  const handleBack = useCallback(() => {
    setActiveStep((prevState) => prevState - 1);
  }, []);

  return (
    <Stepper activeStep={activeStep}>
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

export default DepositStepper;
