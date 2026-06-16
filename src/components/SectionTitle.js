import React from 'react';
import { Box, Typography } from '@mui/material';

const SectionTitle = ({ title }) => (
  <Box sx={{ textAlign: 'center', mb: 4.5 }}>
    <Typography
      sx={{
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 700,
        fontSize: { xs: 15, md: 18 },
        letterSpacing: 2,
        textTransform: 'uppercase',
        color: '#222',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        '&::before, &::after': {
          content: '""',
          display: 'inline-block',
          width: { xs: 30, md: 50 },
          height: '1.5px',
          background: '#d4a017',
          verticalAlign: 'middle',
        },
      }}
    >
      {title}
    </Typography>
    <Box sx={{ textAlign: 'center', mt: 0.5, color: '#e91e8c', fontSize: 18 }}>✦</Box>
  </Box>
);

export default SectionTitle;
