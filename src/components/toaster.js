import { Toaster as HotToaster } from 'react-hot-toast';
import { alpha, useTheme } from '@mui/material/styles';

export const Toaster = () => {
  const theme = useTheme();

  const isDark = theme.palette.mode === 'dark';
  const background = isDark
    ? theme.palette.neutral[50]
    : theme.palette.neutral[900];
  const color = isDark
    ? theme.palette.common.black
    : theme.palette.common.white;

  return (
    <HotToaster
      position="top-center"
      toastOptions={{
        style: {
          color,
          background,
          backdropFilter: 'blur(6px)',
          boxShadow: theme.shadows[16],
        },
      }}
    />
  );
};
