import { useCallback, useState } from 'react';
import ArrowRightIcon from '@untitled-ui/icons-react/build/esm/ArrowRight';
import { Button, Card, Radio, Stack, SvgIcon, Typography } from '@mui/material';

const categoryOptions = [
  {
    title: 'LYRA',
    value: 'LYRA',
  },
  {
    title: 'stkLYRA',
    value: 'stkLYRA',
  },
];

const SelectToken = ({ onBack, onNext, ...other }) => {
  const [category, setCategory] = useState(categoryOptions[1].value);
  const handleCategoryChange = useCallback((category) => {
    setCategory(category);
  }, []);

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
        {categoryOptions.map((option) => (
          <Card
            key={option.value}
            sx={{
              alignItems: 'center',
              cursor: 'pointer',
              display: 'flex',
              p: 2,
              ...(category === option.value && {
                backgroundColor: 'primary.alpha12',
                boxShadow: (theme) => `${theme.palette.primary.main} 0 0 0 1px`,
              }),
            }}
            onClick={() => handleCategoryChange(option.value)}
            variant="outlined"
          >
            <Stack
              direction="row"
              spacing={2}
            >
              <Radio
                checked={category === option.value}
                color="primary"
              />
              <Stack
                style={{ marginLeft: '8px' }}
                alignItems="center"
                justifyContent="center"
              >
                <Typography variant="subtitle1">{option.title}</Typography>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <div>
        <Button
          endIcon={
            <SvgIcon>
              <ArrowRightIcon />
            </SvgIcon>
          }
          onClick={onNext}
          variant="contained"
          style={{ height: '40px', width: '125px' }}
        >
          Continue
        </Button>
      </div>
    </Stack>
  );
};

export default SelectToken;
