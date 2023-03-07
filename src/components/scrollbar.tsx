import { memo } from 'react';
import 'simplebar/dist/simplebar.min.css';
import SimpleBar from 'simplebar-react';
import { styled } from '@mui/material/styles';

const Scrollbar = styled(SimpleBar)``;

export default memo(Scrollbar);
