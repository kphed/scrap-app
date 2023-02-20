import StepperInput from '../input';

const InputAmount = ({ onBack, onNext }) => {
  return (
    <StepperInput
      text="How much do you want to redeem?"
      onNext={onNext}
    />
  );
};

export default InputAmount;
