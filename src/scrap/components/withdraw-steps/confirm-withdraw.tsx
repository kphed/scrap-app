import StepperConfirmation from '../stepper-confirmation';

const ConfirmWithdraw = ({ onBack, onNext }) => (
  <StepperConfirmation
    subtitle="Confirm your withdrawal details below, then click submit to proceed with
    your withdraw."
    actionTitle="Redeeming"
    actionSubtitle="wsLYRA"
    actionValue="1,000,000"
    effectTitle="Receiving"
    effectSubtitle="stkLYRA"
    effectValue="1,000,000"
    onBack={onBack}
    onNext={onNext}
  />
);

export default ConfirmWithdraw;
