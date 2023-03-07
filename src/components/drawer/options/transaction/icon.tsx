import { memo } from 'react';
import Image from 'next/image';
import { Avatar } from '@mui/material';

const Icon = ({ isError }: { isError: boolean }) => {
  let icon = '/icons/pending.png';
  let iconBackgroundColor = 'warning.main';
  let iconHeight = 22.5;
  let iconWidth = 22.5;

  if (isError) {
    icon = '/icons/error.png';
    iconBackgroundColor = 'error.main';
    iconHeight = 20;
    iconWidth = 20;
  }

  return (
    <Avatar
      sx={{
        backgroundColor: iconBackgroundColor,
        height: 50,
        width: 50,
      }}
    >
      <Image
        src={icon}
        height={iconHeight}
        width={iconWidth}
        alt=""
      />
    </Avatar>
  );
};

export default memo(Icon);
