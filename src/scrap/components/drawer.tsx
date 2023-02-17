import { useCallback } from 'react';
import PropTypes from 'prop-types';
import RefreshCcw01Icon from '@untitled-ui/icons-react/build/esm/RefreshCcw01';
import XIcon from '@untitled-ui/icons-react/build/esm/X';
import {
  Badge,
  badgeClasses,
  Drawer,
  IconButton,
  Stack,
  SvgIcon,
  Typography,
} from '@mui/material';
import { Scrollbar } from '../../components/scrollbar';
import { OptionsColorPreset } from '../../components/settings-drawer/options-color-preset';
import { OptionsContrast } from '../../components/settings-drawer/options-contrast';
import { OptionsDirection } from '../../components/settings-drawer/options-direction';
import { OptionsLayout } from '../../components/settings-drawer/options-layout';
import { OptionsNavColor } from '../../components/settings-drawer/options-nav-color';
import { OptionsColorScheme } from '../../components/settings-drawer/options-color-scheme';
import { OptionsStretch } from '../../components/settings-drawer/options-stretch';
import Deposit from 'src/scrap/components/deposit';

const MainDrawer = ({
  title = 'Deposit',
  canReset,
  onClose,
  onUpdate,
  onReset,
  open,
  values = {},
  ...other
}) => {
  const handleFieldUpdate = useCallback(
    (field, value) => {
      onUpdate?.({
        [field]: value,
      });
    },
    [onUpdate]
  );

  return (
    <Drawer
      disableScrollLock
      anchor="right"
      onClose={onClose}
      open={true}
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
          alignItems="center"
          direction="row"
          justifyContent="space-between"
          spacing={3}
          sx={{
            px: 3,
            pt: 2,
          }}
        >
          <Typography variant="h6">{title}</Typography>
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
        <div style={{ padding: '24px 64px 24px 24px' }}>
          <Deposit />
        </div>
      </Scrollbar>
    </Drawer>
  );
};

export default MainDrawer;
