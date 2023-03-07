import { memo } from 'react';
import Deposit from './deposit';
import Redeem from './redeem';

const StakingVault = ({
  action,
  activeStep,
  setActiveStep,
  incrementActiveStep,
  decrementActiveStep,
}: {
  action: string;
  activeStep: number;
  setActiveStep: any;
  incrementActiveStep: any;
  decrementActiveStep: any;
}) => {
  switch (action) {
    case 'deposit':
      return (
        <Deposit
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          onNext={incrementActiveStep}
          onBack={decrementActiveStep}
        />
      );
    case 'redeem':
      return (
        <Redeem
          activeStep={activeStep}
          onNext={incrementActiveStep}
          onBack={decrementActiveStep}
        />
      );
    default:
      return null;
  }
};

export default memo(StakingVault);
