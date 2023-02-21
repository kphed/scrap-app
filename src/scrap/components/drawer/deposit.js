import { useSelector, useDispatch } from 'react-redux';
import drawerDepositSlice from 'src/scrap/store/reducers/drawer/deposit';
import { Step, StepContent, StepLabel, Typography } from '@mui/material';
import { getDepositTokens } from 'src/scrap/data/drawer';
import Stepper from 'src/scrap/components/stepper';
import StepIcon from 'src/scrap/components/stepper/step-icon';
import SelectToken from './options/selector';
import InputAmount from 'src/scrap/components/stepper/deposit/input-amount';
import Approve from 'src/scrap/components/stepper/deposit/approve';
import ConfirmDeposit from 'src/scrap/components/stepper/deposit/confirm-deposit';

const Deposit = ({ project, app }) => {
  const { activeStep, tokenIndex } = useSelector(
    ({ drawerDeposit }) => drawerDeposit
  );
  const dispatch = useDispatch();
  const tokens = getDepositTokens(project, app);
  const onSelect = (index) =>
    dispatch(drawerDepositSlice.actions.setTokenIndex(index));
  const incrementActiveStep = () =>
    dispatch(drawerDepositSlice.actions.setActiveStep(activeStep + 1));

  const steps = [
    {
      title: 'SELECT TOKEN',
      component: (
        <SelectToken
          selectedOption={tokens[tokenIndex]}
          text="Which token would you like to deposit?"
          options={tokens}
          onSelect={onSelect}
          onNext={incrementActiveStep}
        />
      ),
    },
  ];

  return (
    <Stepper activeStep={activeStep}>
      {steps.map((step, index) => {
        const isCurrentStep = activeStep === index;

        return (
          <Step key={step.title}>
            <StepLabel StepIconComponent={StepIcon}>
              <Typography
                sx={{ ml: 2 }}
                variant="overline"
              >
                {step.title}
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
              {step.component}
            </StepContent>
          </Step>
        );
      })}
    </Stepper>
  );
};

export default Deposit;
