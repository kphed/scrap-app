import { Button, Card, Stack, Typography, Divider } from '@mui/material';

const ConfirmWithdraw = ({ onBack, onNext }) => (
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
        Confirm your withdrawal details below, then click submit to proceed with
        your withdraw.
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
              Redeeming
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              1,000,000
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              wsLYRA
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
              Withdrawing
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              1,000,000
            </Typography>
            <Typography
              color="text.secondary"
              variant="caption"
            >
              stkLYRA
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Card>
    <Stack
      alignItems="center"
      direction="row"
      spacing={2}
    >
      <Button
        onClick={onNext}
        variant="contained"
        style={{ height: '40px', width: '125px' }}
      >
        Submit
      </Button>
      <Button
        color="inherit"
        onClick={onBack}
      >
        Back
      </Button>
    </Stack>
  </Stack>
);

export default ConfirmWithdraw;
