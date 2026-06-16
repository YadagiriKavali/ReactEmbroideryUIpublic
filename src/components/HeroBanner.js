import React, { useState, useEffect, useRef } from 'react';
import { Box, Container, Typography, Button, CircularProgress } from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ShieldIcon from '@mui/icons-material/Shield';
import DrawIcon from '@mui/icons-material/Draw';
import { useApp } from '../context/AppContext';

const badges = [
  { icon: ContentCutIcon,        strong: '5000+',   text: 'Designs'  },
  { icon: WorkspacePremiumIcon,  strong: 'Premium', text: 'Quality'  },
  { icon: DrawIcon,              strong: 'Custom',  text: 'Orders'   },
  { icon: LocalShippingIcon,     strong: 'Fast',    text: 'Delivery' },
  { icon: ShieldIcon,            strong: 'Secure',  text: 'Payment'  },
];

// ── Book Now Dialog ────────────────────────────────────────────────────────────
const BookDialog = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <Box onClick={onClose} sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.65)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
      <Box onClick={e => e.stopPropagation()} sx={{ bgcolor: '#fff', borderRadius: 3, p: 4, maxWidth: 420, width: '90%', boxShadow: '0 24px 80px rgba(0,0,0,0.4)', position: 'relative' }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, #f0c040, #e91e8c)', borderRadius: '12px 12px 0 0' }} />
        <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 800, color: '#5a0032', mb: 0.5 }}>Book Appointment</Typography>
        <Typography sx={{ fontSize: 13, color: '#888', mb: 3 }}>Our team will contact you within 24 hours</Typography>
        {[
          { label: 'Your Name', placeholder: 'Enter your name', type: 'text' },
          { label: 'Mobile Number', placeholder: '+91 XXXXX XXXXX', type: 'tel' },
          { label: 'Design Preference', placeholder: 'e.g. Bridal Blouse, Saree Border...', type: 'text' },
        ].map(f => (
          <Box key={f.label} sx={{ mb: 2 }}>
            <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#5a0032', mb: 0.5, textTransform: 'uppercase', letterSpacing: 0.5 }}>{f.label}</Typography>
            <Box component="input" type={f.type} placeholder={f.placeholder}
              style={{ width: '100%', padding: '10px 14px', border: '1.5px solid #e8d0d8', borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }}
              onFocus={e => e.target.style.borderColor = '#e91e8c'}
              onBlur={e => e.target.style.borderColor = '#e8d0d8'}
            />
          </Box>
        ))}
        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Button fullWidth variant="outlined" onClick={onClose}
            sx={{ borderColor: '#ccc', color: '#666', borderRadius: 2, py: 1.2, fontWeight: 700 }}>
            Cancel
          </Button>
          <Button fullWidth variant="contained"
            onClick={() => { alert('Booking confirmed! We will contact you soon. 📞'); onClose(); }}
            sx={{ bgcolor: '#e91e8c', borderRadius: 2, py: 1.2, fontWeight: 700, boxShadow: '0 4px 16px rgba(233,30,140,0.35)', '&:hover': { bgcolor: '#c2006e' } }}>
            Confirm Booking
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

// ── Main Component ─────────────────────────────────────────────────────────────
const HeroBanner = () => {
  const { heroBanners, loading, navigate } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const [bookOpen, setBookOpen]   = useState(false);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const slides  = heroBanners;
  const current = slides[activeIdx] || null;

  useEffect(() => {
    if (activeIdx >= slides.length && slides.length > 0) setActiveIdx(0);
  }, [slides.length]);

  const startTimer = () => {
    clearInterval(timerRef.current);
    if (slides.length <= 1) return;
    timerRef.current = setInterval(() => {
      setAnimating(true);
      setTimeout(() => { setActiveIdx(p => (p + 1) % slides.length); setAnimating(false); }, 300);
    }, 4000);
  };

  useEffect(() => { startTimer(); return () => clearInterval(timerRef.current); }, [slides.length]);

  const goTo = (i) => {
    setAnimating(true);
    setTimeout(() => { setActiveIdx(i); setAnimating(false); }, 300);
    startTimer();
  };
  const prev = () => goTo((activeIdx - 1 + slides.length) % slides.length);
  const next = () => goTo((activeIdx + 1) % slides.length);

  // Loading
  if (loading) return (
    <Box sx={{ background: 'linear-gradient(135deg, #2a0018 0%, #5a0032 100%)', minHeight: { xs: 420, md: 560 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Box sx={{ textAlign: 'center' }}>
        <CircularProgress sx={{ color: '#f0c040' }} size={52} thickness={3} />
        <Typography sx={{ color: '#f0c040', mt: 2, fontFamily: "'Cormorant Garamond', serif", fontSize: 16, opacity: 0.8 }}>Loading collections...</Typography>
      </Box>
    </Box>
  );

  // Empty
  if (!current) return (
    <Box sx={{ background: 'linear-gradient(135deg, #2a0018 0%, #5a0032 100%)', minHeight: { xs: 420, md: 560 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Typography sx={{ color: '#f0c040', fontSize: 18, fontWeight: 600, fontFamily: "'Cormorant Garamond', serif" }}>
        No banners available. Please add from Admin Panel.
      </Typography>
    </Box>
  );

  return (
    <>
      <BookDialog open={bookOpen} onClose={() => setBookOpen(false)} />

      <Box sx={{
        position: 'relative', overflow: 'hidden',
        minHeight: { xs: 520, md: 600 },
        display: 'flex', alignItems: 'center',
        background: 'linear-gradient(135deg, #1a0010 0%, #4a0028 40%, #7a0045 100%)',
      }}>

        {/* Full bleed bg image */}
        <Box sx={{
          position: 'absolute', inset: 0,
          backgroundImage: `url('${current.image}')`,
          backgroundSize: 'cover', backgroundPosition: 'center top',
          opacity: animating ? 0 : 0.22,
          transition: 'opacity 0.5s ease',
          filter: 'saturate(1.3)',
        }} />

        {/* Gradient overlays */}
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(26,0,16,0.95) 0%, rgba(26,0,16,0.7) 55%, rgba(26,0,16,0.1) 100%)' }} />
        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(26,0,16,0.8) 0%, transparent 50%)' }} />

        {/* Gold + pink top line */}
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg, transparent 0%, #f0c040 30%, #e91e8c 60%, #f0c040 80%, transparent 100%)' }} />

        {/* Decorative rings */}
        <Box sx={{ position: 'absolute', top: -80, right: '30%', width: 320, height: 320, borderRadius: '50%', border: '1px solid rgba(240,192,64,0.08)', pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', top: -40, right: '28%', width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(240,192,64,0.12)', pointerEvents: 'none' }} />
        <Box sx={{ position: 'absolute', bottom: -60, left: '20%', width: 280, height: 280, borderRadius: '50%', border: '1px solid rgba(233,30,140,0.08)', pointerEvents: 'none' }} />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 6 }, py: { xs: 5, md: 4 } }}>

            {/* ── LEFT ── */}
            <Box sx={{
              flex: 1,
              opacity: animating ? 0 : 1,
              transform: animating ? 'translateY(12px)' : 'translateY(0)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}>

              {/* Badge pill */}
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(240,192,64,0.12)', border: '1px solid rgba(240,192,64,0.35)', borderRadius: 20, px: 2, py: 0.6, mb: 2.5 }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: '#f0c040', boxShadow: '0 0 8px #f0c040' }} />
                <Typography sx={{ fontSize: 12, fontWeight: 700, color: '#f0c040', letterSpacing: 1.5, textTransform: 'uppercase' }}>
                  {current.badgeText}
                </Typography>
              </Box>

              {/* Title */}
              <Typography component="h1" sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: { xs: 40, sm: 54, md: 72 },
                fontWeight: 900, lineHeight: 0.95,
                color: '#fff', mb: 1,
                textTransform: 'uppercase',
                letterSpacing: -1,
              }}>
                {current.title}
              </Typography>

              {/* Gold underline */}
              <Box sx={{ width: 80, height: 3, background: 'linear-gradient(90deg, #f0c040, #e91e8c)', borderRadius: 2, mb: 2.5, mt: 1.5 }} />

              {/* Subtitle */}
              <Typography sx={{ fontSize: { xs: 14, md: 17 }, color: 'rgba(255,255,255,0.75)', mb: 0.8, fontWeight: 400, letterSpacing: 0.3 }}>
                {current.subtitle}
              </Typography>

              {/* Price */}
              {current.price && (
                <Box sx={{ display: 'inline-flex', alignItems: 'baseline', gap: 0.5, mb: 3 }}>
                  <Typography sx={{ fontSize: 13, color: 'rgba(240,192,64,0.7)', fontWeight: 600 }}>Starting from</Typography>
                  <Typography sx={{ fontSize: 26, color: '#f0c040', fontWeight: 800, fontFamily: "'Cormorant Garamond', serif" }}>
                    ₹{current.price}
                  </Typography>
                </Box>
              )}

              {/* Badges */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, md: 3 }, mb: 4 }}>
                {badges.map((b, i) => {
                  const Icon = b.icon;
                  return (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: 'rgba(240,192,64,0.1)', border: '1px solid rgba(240,192,64,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon sx={{ color: '#f0c040', fontSize: 18 }} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: 12, lineHeight: 1.2, color: '#fff' }}>{b.strong}</Typography>
                        <Typography sx={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', lineHeight: 1 }}>{b.text}</Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              {/* CTA Buttons */}
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                {/* Explore / Browse — navigates to products page */}
                <Button
                  variant="contained"
                  onClick={() => navigate('products')}
                  sx={{
                    background: 'linear-gradient(135deg, #e91e8c 0%, #ad1457 100%)',
                    color: '#fff', px: { xs: 3, md: 4 }, py: 1.5,
                    fontSize: 13, fontWeight: 800, letterSpacing: 1,
                    borderRadius: 2, textTransform: 'uppercase',
                    boxShadow: '0 6px 24px rgba(233,30,140,0.45)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #ff4db8 0%, #c2006e 100%)',
                      boxShadow: '0 8px 32px rgba(233,30,140,0.6)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.25s ease',
                  }}>
                  {current.buttonText || 'EXPLORE DESIGNS'}
                </Button>

                {/* Book Now — opens booking dialog */}
                <Button
                  variant="outlined"
                  startIcon={<CalendarMonthIcon />}
                  onClick={() => setBookOpen(true)}
                  sx={{
                    borderColor: 'rgba(240,192,64,0.6)', color: '#f0c040',
                    px: { xs: 3, md: 4 }, py: 1.5,
                    fontSize: 13, fontWeight: 800, letterSpacing: 1,
                    borderRadius: 2, textTransform: 'uppercase',
                    borderWidth: 1.5,
                    backdropFilter: 'blur(8px)',
                    bgcolor: 'rgba(240,192,64,0.06)',
                    '&:hover': {
                      bgcolor: 'rgba(240,192,64,0.15)',
                      borderColor: '#f0c040',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 6px 20px rgba(240,192,64,0.2)',
                    },
                    transition: 'all 0.25s ease',
                  }}>
                  BOOK NOW
                </Button>
              </Box>

              {/* Slide dots */}
              {slides.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, mt: 4, alignItems: 'center' }}>
                  {slides.map((_, i) => (
                    <Box key={i} onClick={() => goTo(i)} sx={{
                      width: i === activeIdx ? 28 : 8, height: 8,
                      borderRadius: 4, cursor: 'pointer',
                      bgcolor: i === activeIdx ? '#e91e8c' : 'rgba(255,255,255,0.25)',
                      transition: 'all 0.35s ease',
                      '&:hover': { bgcolor: i === activeIdx ? '#e91e8c' : 'rgba(255,255,255,0.5)' },
                    }} />
                  ))}
                  <Typography sx={{ ml: 1, fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>
                    {activeIdx + 1}/{slides.length}
                  </Typography>
                </Box>
              )}
            </Box>

            {/* ── RIGHT IMAGE ── */}
            <Box sx={{ display: { xs: 'none', md: 'block' }, flexShrink: 0, position: 'relative' }}>
              {/* Glow */}
              <Box sx={{ position: 'absolute', inset: -20, borderRadius: 4, background: 'radial-gradient(ellipse, rgba(233,30,140,0.25) 0%, transparent 70%)', filter: 'blur(20px)' }} />

              <Box sx={{
                width: 360, height: 440, borderRadius: 3, overflow: 'hidden', position: 'relative',
                boxShadow: '-12px 12px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(240,192,64,0.15)',
                opacity: animating ? 0 : 1,
                transform: animating ? 'scale(0.97)' : 'scale(1)',
                transition: 'opacity 0.4s ease, transform 0.4s ease',
              }}>
                <Box component="img" src={current.image} alt={current.title}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />

                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(26,0,16,0.85) 0%, transparent 45%)' }} />

                <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: 2.5 }}>
                  <Typography sx={{ color: '#f0c040', fontWeight: 800, fontSize: 15, fontFamily: "'Cormorant Garamond', serif", mb: 0.3 }}>
                    {current.title}
                  </Typography>
                  {current.price && (
                    <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: 600 }}>
                      Starting ₹{current.price}
                    </Typography>
                  )}
                </Box>

                {/* Gold corner */}
                <Box sx={{ position: 'absolute', top: 0, right: 0, width: 0, height: 0, borderStyle: 'solid', borderWidth: '0 48px 48px 0', borderColor: 'transparent #f0c040 transparent transparent', opacity: 0.6 }} />
              </Box>

              {/* Arrows */}
              {slides.length > 1 && (
                <>
                  <Box onClick={prev} sx={{
                    position: 'absolute', top: '50%', left: -20, transform: 'translateY(-50%)',
                    width: 40, height: 40, borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                    '&:hover': { bgcolor: '#f0c040', transform: 'translateY(-50%) scale(1.1)' },
                    transition: 'all 0.2s ease', zIndex: 3,
                  }}>
                    <ChevronLeftIcon sx={{ color: '#5a0032', fontSize: 22 }} />
                  </Box>
                  <Box onClick={next} sx={{
                    position: 'absolute', top: '50%', right: -20, transform: 'translateY(-50%)',
                    width: 40, height: 40, borderRadius: '50%',
                    bgcolor: 'rgba(255,255,255,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
                    '&:hover': { bgcolor: '#f0c040', transform: 'translateY(-50%) scale(1.1)' },
                    transition: 'all 0.2s ease', zIndex: 3,
                  }}>
                    <ChevronRightIcon sx={{ color: '#5a0032', fontSize: 22 }} />
                  </Box>
                </>
              )}
            </Box>

          </Box>
        </Container>

        <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60, background: 'linear-gradient(0deg, rgba(26,0,16,0.6) 0%, transparent 100%)', pointerEvents: 'none' }} />
      </Box>
    </>
  );
};

export default HeroBanner;