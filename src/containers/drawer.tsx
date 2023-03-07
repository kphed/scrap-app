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
import depositDrawerSlice from 'src/store/reducers/drawer/deposit';
import redeemDrawerSlice from 'src/store/reducers/drawer/redeem';
import DepositDrawer from './lyraFinanceDepositDrawer';

const { clearState: clearDrawer } = drawerSlice.actions;
const { clearState: clearDepositDrawer } = depositDrawerSlice.actions;
const { clearState: clearRedeemDrawer } = redeemDrawerSlice.actions;

const Drawer = ({ address }: { address: `0x${string}` }) => {
  const dispatch = useDispatch();
  const {
    title,
    description,
    action,
  }: {
    title: string;
    description: string;
    action: string;
  } = useSelector(({ drawer }: any) => drawer);
  const closeDrawer = () => {
    dispatch(clearDrawer());
    dispatch(clearDepositDrawer());
    dispatch(clearRedeemDrawer());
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
          <Stack
            spacing={2}
            sx={{ mb: 3 }}
          >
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
          <DepositDrawer address={address} />
        </Stack>
      </Scrollbar>
    </MuiDrawer>
  );
};

export default memo(Drawer);
