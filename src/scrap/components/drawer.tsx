import { useSelector, useDispatch } from 'react-redux';
import {
  Drawer as MuiDrawer,
  IconButton,
  Stack,
  SvgIcon,
  Typography,
} from '@mui/material';
import XIcon from '@untitled-ui/icons-react/build/esm/X';
import { Scrollbar } from 'components/scrollbar';
import drawerSlice from 'src/scrap/store/reducers/drawer';
import DepositStepper from 'src/scrap/components/stepper/deposit';
import WithdrawStepper from 'src/scrap/components/stepper/withdraw';

const DrawerContents = ({ project, app, action }) => {
  switch (action) {
    case 'deposit':
      return (
        <DepositStepper
          project={project}
          app={app}
        />
      );
    case 'withdraw':
      return (
        <WithdrawStepper
          project={project}
          app={app}
        />
      );
    default:
      return null;
  }
};

const Drawer = () => {
  const dispatch = useDispatch();
  const { title, description, project, app, action } = useSelector(
    ({ drawer }) => drawer
  );
  const closeDrawer = () => dispatch(drawerSlice.actions.clearDrawer());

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
              project={project}
              app={app}
              action={action}
            />
          </Stack>
        </Stack>
      </Scrollbar>
    </MuiDrawer>
  );
};

export default Drawer;
