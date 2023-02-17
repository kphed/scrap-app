import StepperInput from '../stepper-input';

const InputAmount = ({ onNext }) => {
  return (
    <StepperInput
      text="How much do you want to redeem?"
      onNext={onNext}
    />
  );
};

export default InputAmount;
