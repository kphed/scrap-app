import { Card, Radio, Stack, Typography } from '@mui/material';
import StepperButtons from 'src/scrap/components/stepper/buttons';

const SelectorOption = ({
  selectedOption,
  text,
  options,
  onSelect,
  onNext,
}) => {
  console.log('selectedOption', selectedOption);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h6">{text}</Typography>
      </div>
      <Stack spacing={2}>
        {options.map((option, index) => (
          <Card
            key={option}
            sx={{
              alignItems: 'center',
              cursor: 'pointer',
              display: 'flex',
              p: 2,
              ...(selectedOption === option && {
                backgroundColor: 'primary.alpha12',
                boxShadow: (theme) => `${theme.palette.primary.main} 0 0 0 1px`,
              }),
            }}
            onClick={() => {
              onSelect(index);
            }}
            variant="outlined"
          >
            <Stack
              direction="row"
              spacing={2}
            >
              <Radio
                checked={selectedOption === option}
                color="primary"
              />
              <Stack
                style={{ marginLeft: '8px' }}
                alignItems="center"
                justifyContent="center"
              >
                <Typography variant="subtitle1">{option}</Typography>
              </Stack>
            </Stack>
          </Card>
        ))}
      </Stack>
      <StepperButtons onNext={onNext} />
    </Stack>
  );
};

export default SelectorOption;
