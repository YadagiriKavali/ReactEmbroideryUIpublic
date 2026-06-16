import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import SectionTitle from './SectionTitle';
import { testimonials } from '../data';

const StarRating = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <Box sx={{ display: 'flex', gap: 0.2, mb: 1 }}>
      {[...Array(full)].map((_, i) => (
        <StarIcon key={i} sx={{ fontSize: 16, color: '#d4a017' }} />
      ))}
      {half && <StarHalfIcon sx={{ fontSize: 16, color: '#d4a017' }} />}
    </Box>
  );
};

const Testimonials = () => (
  <Box sx={{ py: { xs: 5, md: 7 }, bgcolor: '#fff' }}>
    <Container maxWidth="xl">
      <SectionTitle title="What Our Customers Say" />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: { xs: 2.5, md: 3 },
        }}
      >
        {testimonials.map((t) => (
          <Box
            key={t.id}
            sx={{
              p: { xs: 2.5, md: 3 },
              bgcolor: '#f8f4f0',
              borderRadius: 2,
              position: 'relative',
              transition: 'box-shadow 0.2s',
              '&:hover': { boxShadow: '0 4px 20px rgba(0,0,0,0.09)' },
            }}
          >
            {/* Quote mark */}
            <Typography
              sx={{
                position: 'absolute', top: 12, left: 16,
                fontSize: 56, color: '#e91e8c', opacity: 0.18,
                fontFamily: 'Georgia, serif', lineHeight: 1,
              }}
            >
              "
            </Typography>

            <StarRating rating={t.rating} />

            <Typography sx={{ fontSize: 13, color: '#444', lineHeight: 1.75, mb: 2.5 }}>
              {t.text}
            </Typography>

            {/* Author */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box
                component="img"
                src={t.avatar}
                alt={t.name}
                sx={{
                  width: 46, height: 46, borderRadius: '50%', objectFit: 'cover',
                  border: '2px solid #e91e8c',
                }}
              />
              <Box>
                <Typography sx={{ fontWeight: 700, fontSize: 13 }}>{t.name}</Typography>
                <Typography sx={{ fontSize: 11.5, color: '#888' }}>{t.city}</Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Container>
  </Box>
);

export default Testimonials;
