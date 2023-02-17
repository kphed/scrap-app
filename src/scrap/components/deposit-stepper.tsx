import SelectToken from './deposit-steps/select-token';
import InputAmount from './deposit-steps/input-amount';
import ConfirmDeposit from './deposit-steps/confirm-deposit';
import MainStepper from './main-stepper';

const DepositStepper = () => {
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
      label: 'CONFIRM DEPOSIT',
      content: ConfirmDeposit,
    },
  ];

  return <MainStepper steps={steps} />;
};

export default DepositStepper;
