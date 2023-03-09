import { memo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Radio, Stack, Typography, Button, SvgIcon } from '@mui/material';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import depositSlice from 'src/store/deposit';
import depositSelectTokenSlice from 'src/store/deposit/selectToken';

const { selectTokenNext } = depositSlice.actions;
const { setTokenIndex } = depositSelectTokenSlice.actions;

const SelectToken = () => {
  const dispatch = useDispatch();
  const { tokenIndex, tokens } = useSelector(
    (state: any) => state.depositSelectToken
  );
  const token = tokens[tokenIndex];

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">
          Which token would you like to deposit?
        </Typography>
      </div>
      <Stack spacing={2}>
        {tokens.map((token: string, index: number) => {
          const checked = tokenIndex === index;

          return (
            <Card
              key={token}
              sx={{
                alignItems: 'center',
                cursor: 'pointer',
                display: 'flex',
                p: 2,
                ...(checked && {
                  backgroundColor: 'primary.alpha12',
                  boxShadow: (theme) =>
                    `${theme.palette.primary.main} 0 0 0 1px`,
                }),
              }}
              onClick={() => {
                dispatch(setTokenIndex(index));
              }}
              variant="outlined"
            >
              <Stack
                direction="row"
                spacing={2}
              >
                <Radio
                  checked={checked}
                  color="primary"
                />
                <Stack
                  style={{ marginLeft: '8px' }}
                  alignItems="center"
                  justifyContent="center"
                >
                  <Typography variant="subtitle1">{token}</Typography>
                </Stack>
              </Stack>
            </Card>
          );
        })}
      </Stack>
      <Button
        endIcon={
          <SvgIcon>
            <ArrowRightIcon />
          </SvgIcon>
        }
        color="primary"
        variant="contained"
        style={{ height: 40, width: 125 }}
        onClick={() => dispatch(selectTokenNext())}
      >
        Continue
      </Button>
    </Stack>
  );
};

export default memo(SelectToken);
