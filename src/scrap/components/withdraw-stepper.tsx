import InputAmount from './withdraw-steps/input-amount';
import ConfirmWithdraw from './withdraw-steps/confirm-withdraw';
import MainStepper from './main-stepper';

const WithdrawStepper = () => {
  const steps = [
    {
      label: 'INPUT AMOUNT',
      content: InputAmount,
    },
    {
      label: 'CONFIRM WITHDRAW',
      content: ConfirmWithdraw,
    },
  ];

  return <MainStepper steps={steps} />;
};

export default WithdrawStepper;
