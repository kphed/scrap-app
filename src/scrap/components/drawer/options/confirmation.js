import { Card, Stack, Typography, Divider } from '@mui/material';
import StepperButtons from 'src/scrap/components/stepper/buttons';

const ConfirmationDetails = ({ title, value, subtitle }) => (
  <Stack
    alignItems="center"
    justifyContent="center"
    spacing={0.1}
  >
    <Typography
      variant="subtitle1"
      style={{ fontSize: '14px' }}
    >
      {title}
    </Typography>
    <Typography
      color="text.secondary"
      variant="caption"
    >
      {value}
    </Typography>
    <Typography
      color="text.secondary"
      variant="caption"
    >
      {subtitle}
    </Typography>
  </Stack>
);

const ConfirmationOption = ({
  text,
  leftTitle,
  leftSubtitle,
  leftValue,
  rightTitle,
  rightSubtitle,
  rightValue,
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
    <Card variant="outlined">
      <Stack
        spacing={2}
        justifyContent="center"
        style={{ padding: '8px', height: '105px' }}
      >
        <Stack
          direction="row"
          justifyContent="center"
          style={{ width: '100%' }}
          spacing={5.25}
        >
          <ConfirmationDetails
            title={leftTitle}
            value={leftValue}
            subtitle={leftSubtitle}
          />
          <Stack>
            <Divider orientation="vertical" />
          </Stack>
          <ConfirmationDetails
            title={rightTitle}
            value={rightValue}
            subtitle={rightSubtitle}
          />
        </Stack>
      </Stack>
    </Card>
    <StepperButtons
      onBack={onBack}
      onNext={onNext}
      nextText="Submit"
      showNextIcon={false}
    />
  </Stack>
);

export default ConfirmationOption;
