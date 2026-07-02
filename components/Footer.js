import Link from 'next/link';
import { Box, Container, Grid, Typography, Divider, IconButton } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#2C2A27',
        color: '#FAF8F3',
        pt: 8,
        pb: 4,
        mt: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={6} sx={{ mb: 6 }}>
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '1.3rem',
                letterSpacing: '0.28em',
                color: '#FAF8F3',
                mb: 2,
              }}
            >
              KALA<span style={{ color: '#C8602A' }}>Z</span>EN
              <Box component="span" sx={{ fontSize: '0.65rem', letterSpacing: '0.35em', ml: 1.5, opacity: 0.6 }}>
                SPACES
              </Box>
            </Box>
            <Typography
              variant="body2"
              sx={{
                color: 'rgba(250,248,243,0.6)',
                fontFamily: '"Cormorant Garamond", serif',
                fontStyle: 'italic',
                fontSize: '1rem',
                lineHeight: 1.8,
                maxWidth: 280,
              }}
            >
              Where art meets tranquility. Every space has a story waiting to be told.
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
              <IconButton
                href="https://instagram.com"
                target="_blank"
                sx={{ color: 'rgba(250,248,243,0.7)', '&:hover': { color: '#C8602A' } }}
              >
                <InstagramIcon fontSize="small" />
              </IconButton>
              <IconButton
                href="https://wa.me/917498385158"
                target="_blank"
                sx={{ color: 'rgba(250,248,243,0.7)', '&:hover': { color: '#7A9B8A' } }}
              >
                <WhatsAppIcon fontSize="small" />
              </IconButton>
              <IconButton
                href="mailto:studio@kalazenspaces.com"
                sx={{ color: 'rgba(250,248,243,0.7)', '&:hover': { color: '#C4A882' } }}
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography
              sx={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C8602A',
                mb: 2.5,
              }}
            >
              Navigate
            </Typography>
            {[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
              { label: 'Projects', href: '/projects' },
              { label: 'Inquiries', href: '/inquiries' },
            ].map((link) => (
              <Box key={link.href} sx={{ mb: 1.5 }}>
                <Link href={link.href}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(250,248,243,0.65)',
                      fontSize: '0.85rem',
                      letterSpacing: '0.05em',
                      cursor: 'pointer',
                      transition: 'color 0.2s',
                      '&:hover': { color: '#FAF8F3' },
                    }}
                  >
                    {link.label}
                  </Typography>
                </Link>
              </Box>
            ))}
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography
              sx={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C8602A',
                mb: 2.5,
              }}
            >
              Services
            </Typography>
            {['Budget Interiors', 'Mid Interiors', 'Premium Interiors', 'Space Planning', 'Consultation'].map((s) => (
              <Box key={s} sx={{ mb: 1.5 }}>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(250,248,243,0.65)', fontSize: '0.85rem' }}
                >
                  {s}
                </Typography>
              </Box>
            ))}
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography
              sx={{
                fontSize: '0.68rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#C8602A',
                mb: 2.5,
              }}
            >
              Get in Touch
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(250,248,243,0.65)', mb: 1, fontSize: '0.85rem' }}>
              Pune, Maharashtra, India
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(250,248,243,0.65)', mb: 1, fontSize: '0.85rem' }}>
              studio@kalazenspaces.com
            </Typography>
            <Box
              component="a"
              href="tel:+917498385158"
              sx={{
                display: 'block',
                color: 'rgba(250,248,243,0.65)',
                fontSize: '0.85rem',
                textDecoration: 'none',
                mb: 2,
                transition: 'color 0.2s',
                '&:hover': { color: '#C8602A' },
              }}
            >
              +91 74983 85158
            </Box>
            <Box
              component={Link}
              href="/inquiries"
              sx={{
                display: 'inline-block',
                border: '1px solid rgba(250,248,243,0.3)',
                color: '#FAF8F3',
                px: 3,
                py: 1.2,
                fontSize: '0.72rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                  borderColor: '#C8602A',
                  color: '#C8602A',
                },
              }}
            >
              Book Free Consultation
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(250,248,243,0.1)', mb: 3 }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="caption" sx={{ color: 'rgba(250,248,243,0.4)', letterSpacing: '0.08em' }}>
            © 2025 Kalazen Spaces · Pune
          </Typography>
          <Typography
            variant="caption"
            sx={{
              color: 'rgba(250,248,243,0.3)',
              fontFamily: '"Cormorant Garamond", serif',
              fontStyle: 'italic',
              fontSize: '0.8rem',
            }}
          >
            Artful spaces. Serene living.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
