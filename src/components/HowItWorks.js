import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SectionTitle from './SectionTitle';
import { howItWorksSteps } from '../data';

const HowItWorks = () => (
  <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#f8f4f0' }}>
    <Container maxWidth="xl">
      <SectionTitle title="How It Works" />
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: { xs: 1, md: 0 },
        }}
      >
        {howItWorksSteps.map((step, index) => (
          <React.Fragment key={step.id}>
            <Box sx={{ textAlign: 'center', px: { xs: 1, md: 1.5 }, py: 1, minWidth: { xs: 80, md: 120 } }}>
              {/* Icon circle */}
              <Box
                sx={{
                  width: { xs: 58, md: 68 },
                  height: { xs: 58, md: 68 },
                  borderRadius: '50%',
                  bgcolor: step.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  mx: 'auto', mb: 1.2,
                }}
              >
                <i className={`fa-solid ${step.icon}`} style={{ fontSize: 26, color: step.iconColor }} />
              </Box>
              <Typography sx={{ fontWeight: 700, fontSize: 11, color: '#222', mb: 0.3 }}>
                {step.title}
              </Typography>
              <Typography sx={{ fontSize: 10.5, color: '#666', lineHeight: 1.4 }}>
                {step.desc}
              </Typography>
            </Box>

            {/* Arrow between steps */}
            {index < howItWorksSteps.length - 1 && (
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', mb: 2.5 }}>
                <ChevronRightIcon sx={{ color: '#e91e8c', fontSize: 24 }} />
              </Box>
            )}
          </React.Fragment>
        ))}
      </Box>
    </Container>
  </Box>
);

export default HowItWorks;
