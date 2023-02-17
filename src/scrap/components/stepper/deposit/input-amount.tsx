import StepperInput from '../input';

const InputAmount = ({ onBack, onNext }) => {
  return (
    <StepperInput
      text="How much do you want to deposit?"
      onBack={onBack}
      onNext={onNext}
    />
  );
};

export default InputAmount;
