import CheckIcon from '@untitled-ui/icons-react/build/esm/Check';
import { Avatar, SvgIcon } from '@mui/material';

const StepIcon = ({ active, completed, icon }) => {
  return (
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
};

export default StepIcon;
