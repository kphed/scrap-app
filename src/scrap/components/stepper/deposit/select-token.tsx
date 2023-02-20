import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Radio, Stack, Typography } from '@mui/material';
import depositSlice from 'src/scrap/store/reducers/deposit';
import StepperButtons from '../buttons';

const { setToken } = depositSlice.actions;
const tokenOptions = ['stkLYRA', 'LYRA'];

const SelectToken = ({ onBack, onNext, ...other }) => {
  const { token } = useSelector(({ deposit }) => deposit);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!token) dispatch(setToken(tokenOptions[0]));
  }, [token]);

  return (
    <Stack
      spacing={3}
      {...other}
    >
      <div>
        <Typography variant="h6">
          Which token do you want to deposit?
        </Typography>
      </div>
      <Stack spacing={2}>
        {tokenOptions.map((tokenOption) => (
          <Card
            key={tokenOption}
            sx={{
              alignItems: 'center',
              cursor: 'pointer',
              display: 'flex',
              p: 2,
              ...(token === tokenOption && {
                backgroundColor: 'primary.alpha12',
                boxShadow: (theme) => `${theme.palette.primary.main} 0 0 0 1px`,
              }),
            }}
            onClick={() => dispatch(setToken(tokenOption))}
            variant="outlined"
          >
            <Stack
              direction="row"
              spacing={2}
            >
              <Radio
                checked={token === tokenOption}
                color="primary"
              />
              <Stack
                style={{ marginLeft: '8px' }}
                alignItems="center"
                justifyContent="center"
              >
                <Typography variant="subtitle1">{tokenOption}</Typography>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <StepperButtons onNext={onNext} />
    </Stack>
  );
};

export default SelectToken;
