import Image from 'next/image';
import NextLink from 'next/link';
import {
  Box,
  Link,
  Stack,
  Typography,
  Card,
  CardContent,
  Avatar,
} from '@mui/material';
import { paths } from 'src/paths';

const MainCard = ({
  icon,
  iconColor,
  iconHeight,
  iconWidth,
  title,
  description,
  cardOptions,
  cardButtons,
  ...other
}) => {
  return (
    <Card {...other}>
      <CardContent>
        <Stack
          alignItems="flex-start"
          spacing={2}
          direction={{
            xs: 'column',
            sm: 'row',
          }}
        >
          <Avatar
            component={NextLink}
            href={paths.dashboard.jobs.companies.details}
            variant="rounded"
            sx={{ bgcolor: iconColor }}
          >
            <Image
              src={icon}
              height={iconHeight}
              width={iconWidth}
              alt="Robo Vault icon"
            />
          </Avatar>
          <Stack spacing={1}>
            <Link
              color="text.primary"
              component={NextLink}
              href={paths.dashboard.jobs.companies.details}
              variant="h6"
            >
              {title}
            </Link>
            <Typography variant="body2">{description}</Typography>
          </Stack>
        </Stack>
        <Box sx={{ mt: 3, mb: 3 }}>{cardOptions}</Box>
        {cardButtons}
      </CardContent>
    </Card>
  );
};

export default MainCard;
