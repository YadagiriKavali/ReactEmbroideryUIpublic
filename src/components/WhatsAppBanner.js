import React from 'react';
import { Box, Button, Typography, Container } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const WhatsAppBanner = () => (
  <Box sx={{ bgcolor: '#3d0022', py: { xs: 3, md: 3.5 } }}>
    <Container maxWidth="xl">
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        {/* Left */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <WhatsAppIcon sx={{ fontSize: 46, color: '#25D366' }} />
          <Box>
            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: { xs: 15, md: 18 } }}>
              NEED HELP CHOOSING THE RIGHT DESIGN?
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>
              Chat with our experts on WhatsApp
            </Typography>
          </Box>
        </Box>

        {/* Button */}
        <Button
          variant="contained"
          startIcon={<WhatsAppIcon />}
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          sx={{
            bgcolor: '#25D366', color: '#fff',
            fontWeight: 700, fontSize: 14, px: 3.5, py: 1.3,
            '&:hover': { bgcolor: '#1da851' },
          }}
        >
          CHAT ON WHATSAPP
        </Button>
      </Box>
    </Container>
  </Box>
);

export default WhatsAppBanner;
