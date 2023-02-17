import StepperConfirmation from '../stepper-confirmation';

const ConfirmDeposit = ({ onBack, onNext }) => (
  <StepperConfirmation
    subtitle="Confirm your deposit details below, then click submit to proceed with
  your deposit."
    actionTitle="Depositing"
    actionSubtitle="stkLYRA"
    actionValue="1,000,000"
    effectTitle="Receiving"
    effectSubtitle="wsLYRA"
    effectValue="1,000,000"
    onBack={onBack}
    onNext={onNext}
  />
);

export default ConfirmDeposit;
