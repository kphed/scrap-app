import { memo } from 'react';
import { Button } from '@mui/material';

const styles = {
  button: { borderRadius: 8, width: 108, height: 42.5 },
};

const CardButton = ({ text, color, variant, action, disabled }) => (
  <Button
    color={color}
    variant={variant}
    onClick={action}
    disabled={disabled}
    style={styles.button}
  >
    {text}
  </Button>
);

export default memo(CardButton);
