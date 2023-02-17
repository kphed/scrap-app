import InputAmount from './input-amount';
import ConfirmWithdraw from './confirm-withdraw';
import MainStepper from '..';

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
