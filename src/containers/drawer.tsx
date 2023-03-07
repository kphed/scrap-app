import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  Drawer as MuiDrawer,
  IconButton,
  Stack,
  SvgIcon,
  Typography,
} from '@mui/material';
import XIcon from '@untitled-ui/icons-react/build/esm/X';
import Scrollbar from 'src/components/scrollbar';
import drawerSlice from 'src/store/reducers/drawer';
import drawerDepositSlice from 'src/store/reducers/drawer/deposit';
import drawerRedeemSlice from 'src/store/reducers/drawer/redeem';
import Deposit from '../components/drawer/deposit';
import Redeem from '../components/drawer/redeem';

const DrawerContents = ({
  action,
  activeStep,
  setActiveStep,
  incrementActiveStep,
  decrementActiveStep,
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

const Drawer = () => {
  const dispatch = useDispatch();
  const { title, description, action, activeStep } = useSelector(
    ({ drawer }) => drawer
  );
  const setActiveStep = (step) =>
    dispatch(drawerSlice.actions.setActiveStep(step));
  const incrementActiveStep = () =>
    dispatch(drawerSlice.actions.incrementActiveStep());
  const decrementActiveStep = () =>
    dispatch(drawerSlice.actions.decrementActiveStep());
  const closeDrawer = () => {
    dispatch(drawerSlice.actions.clearState());
    dispatch(drawerDepositSlice.actions.clearState());
    dispatch(drawerRedeemSlice.actions.clearState());
  };

  return (
    <MuiDrawer
      disableScrollLock
      anchor="right"
      open={!!title}
      onClose={closeDrawer}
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
              <Typography variant="h6">{title}</Typography>
              <Stack
                alignItems="center"
                direction="row"
                spacing={0.5}
              >
                <IconButton
                  color="inherit"
                  onClick={closeDrawer}
                >
                  <SvgIcon>
                    <XIcon />
                  </SvgIcon>
                </IconButton>
              </Stack>
            </Stack>
            <Stack style={{ width: '400px' }}>
              <Typography variant="caption">{description}</Typography>
            </Stack>
          </Stack>
          <Stack sx={{ mt: 3 }}>
            <DrawerContents
              action={action}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              incrementActiveStep={incrementActiveStep}
              decrementActiveStep={decrementActiveStep}
            />
          </Stack>
        </Stack>
      </Scrollbar>
    </MuiDrawer>
  );
};

export default memo(Drawer);
