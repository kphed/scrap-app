import Image from 'next/image';
import NextLink from 'next/link';
import { Box, Card, CardHeader, CardContent, Avatar } from '@mui/material';
import { paths } from 'src/paths';

const styles = {
  cardHeader: { paddingBottom: 0 },
  cardContent: { paddingTop: 0 },
};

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
      <CardHeader
        style={styles.cardHeader}
        avatar={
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
        }
        title={title}
        subheader={description}
      />
      <CardContent style={styles.cardContent}>
        <Box sx={{ mt: 3, mb: 3 }}>{cardOptions}</Box>
        {cardButtons}
      </CardContent>
    </Card>
  );
};

export default MainCard;
