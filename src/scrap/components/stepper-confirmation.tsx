import { Card, Stack, Typography, Divider } from '@mui/material';
import StepperButtons from './stepper-buttons';

const StepperConfirmation = ({
  subtitle,
  actionTitle,
  actionSubtitle,
  actionValue,
  effectTitle,
  effectSubtitle,
  effectValue,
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
        {subtitle}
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
          <Stack
            alignItems="center"
            justifyContent="center"
            spacing={0.1}
          >
            <Typography
              variant="subtitle1"
              style={{ fontSize: '14px' }}
            >
              {actionTitle}
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              {actionValue}
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              {actionSubtitle}
            </Typography>
          </Stack>
          <Stack>
            <Divider orientation="vertical" />
          </Stack>
          <Stack
            alignItems="center"
            justifyContent="center"
            spacing={0.1}
          >
            <Typography
              variant="subtitle1"
              style={{ fontSize: '14px' }}
            >
              {effectTitle}
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              {effectValue}
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              {effectSubtitle}
            </Typography>
          </Stack>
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

export default StepperConfirmation;
