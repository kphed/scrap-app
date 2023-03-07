import { memo, ReactNode } from 'react';
import { Avatar, SvgIcon } from '@mui/material';
import CheckIcon from '@untitled-ui/icons-react/build/esm/Check';

const Icon = ({
  active,
  completed,
  icon,
}: {
  active: boolean;
  completed: boolean;
  icon: ReactNode;
}) => (
  <Avatar
    sx={{
      height: 40,
      width: 40,
      ...((active || completed) && {
        backgroundColor: 'primary.main',
        color: 'primary.contrastText',
      }),
    }}
    variant="rounded"
  >
    {completed ? (
      <SvgIcon>
        <CheckIcon />
      </SvgIcon>
    ) : (
      icon
    )}
  </Avatar>
);

export default memo(Icon);
