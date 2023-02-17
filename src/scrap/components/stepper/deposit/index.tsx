import SelectToken from './select-token';
import InputAmount from './input-amount';
import ConfirmDeposit from './confirm-deposit';
import MainStepper from '..';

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
