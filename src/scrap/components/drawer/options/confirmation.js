import { memo } from 'react';
import { Card, Stack, Typography } from '@mui/material';
import StepperButtons from 'src/scrap/components/stepper/buttons';

const ConfirmationDetails = ({ title, subtitle, value }) => (
  <Card
    variant="outlined"
    style={{ padding: '8px', height: '85px' }}
  >
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={0.1}
      style={{ height: '100%' }}
    >
      <Typography
        variant="subtitle1"
        style={{ fontSize: '14px' }}
      >
        {`${title} (${subtitle}):`}
      </Typography>
      <Typography
        color="text.secondary"
        variant="subtitle1"
        style={{ fontSize: '14px' }}
      >
        {value}
      </Typography>
    </Stack>
  </Card>
);

const ConfirmationOption = ({
  text,
  topTitle,
  topSubtitle,
  topValue,
  bottomTitle,
  bottomSubtitle,
  bottomValue,
  onBack,
  onNext,
}) => (
  <Stack spacing={3}>
    <div>
      <Typography
        variant="h6"
        sx={{ mb: 2 }}
      >
        Almost done!
      </Typography>
      <Typography
        color="text.secondary"
        variant="body2"
      >
        {text}
      </Typography>
    </div>
    <ConfirmationDetails
      title={topTitle}
      value={topValue}
      subtitle={topSubtitle}
    />
    <ConfirmationDetails
      title={bottomTitle}
      value={bottomValue}
      subtitle={bottomSubtitle}
    />
    <StepperButtons
      onBack={onBack}
      onNext={onNext}
      nextText="Submit"
      showNextIcon={false}
    />
  </Stack>
);

export default memo(ConfirmationOption);
