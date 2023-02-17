import XIcon from '@untitled-ui/icons-react/build/esm/X';
import { Drawer, IconButton, Stack, SvgIcon, Typography } from '@mui/material';
import { Scrollbar } from '../../components/scrollbar';

const MainDrawer = ({
  title = '',
  subtitle = '',
  open = false,
  handleClose,
  contents,
  ...other
}) => {
  return (
    <Drawer
      disableScrollLock
      anchor="right"
      onClose={handleClose}
      open={open}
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
      {...other}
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
                  onClick={handleClose}
                >
                  <SvgIcon>
                    <XIcon />
                  </SvgIcon>
                </IconButton>
              </Stack>
            </Stack>
            <Stack style={{ width: '400px' }}>
              <Typography variant="caption">{subtitle}</Typography>
            </Stack>
          </Stack>
          <Stack sx={{ mt: 3 }}>{contents}</Stack>
        </Stack>
      </Scrollbar>
    </Drawer>
  );
};

export default MainDrawer;
