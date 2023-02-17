import CheckIcon from '@untitled-ui/icons-react/build/esm/Check';
import {
  Avatar,
  Button,
  Card,
  Stack,
  SvgIcon,
  Typography,
  Divider,
} from '@mui/material';

const JobPreview = () => (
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
        Confirm your deposit details below, then click submit to proceed with
        your deposit.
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
              Depositing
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
              Receiving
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
        </Stack>
      </Stack>
    </Card>
    <Button variant="contained">Submit</Button>
  </Stack>
);

export default JobPreview;
