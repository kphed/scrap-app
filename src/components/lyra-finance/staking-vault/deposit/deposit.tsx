import { memo, ReactNode } from 'react';
import {
  Drawer,
  Stack,
  SvgIcon,
  IconButton,
  Stepper,
  Step,
  StepContent,
  StepLabel,
  Typography,
} from '@mui/material';
import XIcon from '@untitled-ui/icons-react/build/esm/X';
import StepIcon from '../../../stepper/icon';
import Scrollbar from 'src/components/scrollbar';

// import InputOption from './options/input';
// import ConfirmationOption from './options/confirmation';
// import ApprovalOption from './options/approval';
// import TransactionOption from './options/deposit';

const typographyProps: { sx: { ml: number }; variant: 'overline' } = {
  sx: { ml: 2 },
  variant: 'overline',
};

const getStepContentStyle = (activeStep: number, step: number) => ({
  borderLeftColor: 'divider',
  borderLeftWidth: 2,
  ml: '20px',
  ...(activeStep === step && {
    py: 4,
  }),
});

const DepositDrawer = ({
  open,
  onClose,
  activeStep,
  steps,
}: {
  open: boolean;
  onClose: any;
  activeStep: number;
  steps: {
    title: string;
    component: ReactNode;
  }[];
}) => (
  <Drawer
    disableScrollLock
    anchor="right"
    open={open}
    onClose={onClose}
    ModalProps={{
      BackdropProps: {
        invisible: true,
      },
      sx: { zIndex: 1400 },
    }}
    PaperProps={{
      elevation: 24,
      sx: {
        maxWidth: '100%',
        width: 440,
      },
    }}
  >
    <Scrollbar
      sx={{
        height: '100%',
        '& .simplebar-content': {
          height: '100%',
        },
        '& .simplebar-scrollbar:before': {
          background: 'var(--nav-scrollbar-color)',
        },
      }}
    >
      <Stack
        sx={{
          px: 4,
          pt: 3,
        }}
      >
        <Stack spacing={2}>
          <Stack
            alignItems="center"
            direction="row"
            justifyContent="space-between"
            spacing={3}
          >
            <Typography variant="h6">Deposit</Typography>
            <Stack
              alignItems="center"
              direction="row"
              spacing={0.5}
            >
              <IconButton
                color="inherit"
                onClick={onClose}
              >
                <SvgIcon>
                  <XIcon />
                </SvgIcon>
              </IconButton>
            </Stack>
          </Stack>
          <Stack style={{ width: '400px' }}>
            <Typography variant="caption">
              Deposit stkLYRA or LYRA and receive wsLYRA, which boosts your APR
              and is instantly exchangeable for LYRA (no 14-day delay).
            </Typography>
          </Stack>
        </Stack>
        <Stack sx={{ mt: 3 }}>
          <Stepper
            activeStep={activeStep}
            orientation="vertical"
            sx={{
              '& .MuiStepConnector-line': {
                borderLeftColor: 'divider',
                borderLeftWidth: 2,
                ml: 1,
              },
            }}
          >
            {steps.map(({ title, component }, index) => (
              <Step key={title}>
                <StepLabel StepIconComponent={StepIcon}>
                  <Typography {...typographyProps}>{title}</Typography>
                </StepLabel>
                <StepContent sx={getStepContentStyle(activeStep, index)}>
                  {component}
                </StepContent>
              </Step>
            ))}
          </Stepper>
        </Stack>
      </Stack>
    </Scrollbar>
  </Drawer>
);

export default memo(DepositDrawer);
