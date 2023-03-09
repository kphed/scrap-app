import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Radio, Stack, Typography } from '@mui/material';
import StepperButtons from 'src/components/stepper/buttons';

const SelectToken = ({
  selectedTokenIndex,
  onSelect,
  onNext,
}: {
  selectedTokenIndex: number;
  onSelect: any;
  onNext: any;
}) => {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          Which token would you like to deposit?
        </Typography>
      </div>
      <Stack spacing={2}>
        <Card
          sx={{
            alignItems: 'center',
            cursor: 'pointer',
            display: 'flex',
            p: 2,
            ...(selectedTokenIndex === 0 && {
              backgroundColor: 'primary.alpha12',
              boxShadow: (theme) => `${theme.palette.primary.main} 0 0 0 1px`,
            }),
          }}
          onClick={() => {
            onSelect(0);
          }}
          variant="outlined"
        >
          <Stack
            direction="row"
            spacing={2}
          >
            <Radio
              checked={selectedTokenIndex === 0}
              color="primary"
            />
            <Stack
              style={{ marginLeft: '8px' }}
              alignItems="center"
              justifyContent="center"
            >
              <Typography variant="subtitle1">stkLYRA</Typography>
            </Stack>
          </Stack>
        </Card>
        <Card
          sx={{
            alignItems: 'center',
            cursor: 'pointer',
            display: 'flex',
            p: 2,
            ...(selectedTokenIndex === 1 && {
              backgroundColor: 'primary.alpha12',
              boxShadow: (theme) => `${theme.palette.primary.main} 0 0 0 1px`,
            }),
          }}
          onClick={() => {
            onSelect(1);
          }}
          variant="outlined"
        >
          <Stack
            direction="row"
            spacing={2}
          >
            <Radio
              checked={selectedTokenIndex === 1}
              color="primary"
            />
            <Stack
              style={{ marginLeft: '8px' }}
              alignItems="center"
              justifyContent="center"
            >
              <Typography variant="subtitle1">LYRA</Typography>
            </Stack>
          </Stack>
        </Card>
      </Stack>
      <StepperButtons onNext={onNext} />
    </Stack>
  );
};

export default memo(SelectToken);
