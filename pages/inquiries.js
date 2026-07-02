import { useRef, useState } from 'react';
import Head from 'next/head';
import {
  Box, Container, Grid, Typography, TextField, Button, MenuItem,
  Snackbar, Alert, CircularProgress,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import Layout from '@/components/Layout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{ hidden: fadeUp.hidden, visible: { ...fadeUp.visible, transition: { ...fadeUp.visible.transition, delay } } }}
    >
      {children}
    </motion.div>
  );
}

const BUDGET_TIERS = [
  { value: 'essential', label: 'Essential — Budget Interiors' },
  { value: 'mid', label: 'Mid — Quality & Value' },
  { value: 'premium', label: 'Signature — Premium Interiors' },
  { value: 'unsure', label: "I'm not sure yet" },
];

const SPACE_TYPES = [
  { value: 'apartment', label: 'Apartment / Flat' },
  { value: 'independent-home', label: 'Independent Home / Villa' },
  { value: 'commercial', label: 'Commercial Space' },
  { value: 'modular', label: 'Modular Kitchen / Wardrobe' },
  { value: 'other', label: 'Other' },
];

const INITIAL = {
  name: '',
  email: '',
  phone: '',
  spaceType: '',
  budgetTier: '',
  area: '',
  location: '',
  message: '',
};

export default function InquiriesPage() {
  const [form, setForm] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setSnack({ open: true, message: "Thank you! We'll be in touch within 24 hours.", severity: 'success' });
        setForm(INITIAL);
      } else {
        setSnack({ open: true, message: data.error || 'Something went wrong. Please try again.', severity: 'error' });
      }
    } catch {
      setSnack({ open: true, message: 'Network error. Please try again.', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#FAF8F3',
      '& fieldset': { borderColor: '#D4C9BC' },
      '&:hover fieldset': { borderColor: '#C8602A' },
      '&.Mui-focused fieldset': { borderColor: '#C8602A', borderWidth: 1 },
    },
    '& .MuiInputLabel-root.Mui-focused': { color: '#C8602A' },
    '& .MuiInputBase-input': { fontSize: '0.95rem', color: '#2C2A27' },
  };

  return (
    <>
      <Head>
        <title>Book a Consultation — Kalazen Spaces</title>
        <meta name="description" content="Share your vision with Kalazen Spaces and start your interior design journey. Free 30-minute discovery call." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* HERO */}
      <Box sx={{ pt: { xs: 16, md: 20 }, pb: { xs: 8, md: 10 }, bgcolor: '#2C2A27', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(200,96,42,0.1) 0%, transparent 60%)' }} />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <Typography sx={{ fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#C8602A', mb: 3 }}>
              Custom Inquiry
            </Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '5rem' }, color: '#FAF8F3', mb: 2 }}>
              Let&apos;s design your
            </Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '5rem' }, color: '#C8602A', fontStyle: 'italic', mb: 4 }}>
              dream space.
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(250,248,243,0.65)', maxWidth: 480, lineHeight: 1.9 }}>
              Share the details of your project and we&apos;ll get back to you within 24 hours
              to schedule a free 30-minute discovery call.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* FORM + INFO */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#F0EBE4' }}>
        <Container maxWidth="xl">
          <Grid container spacing={8}>
            {/* FORM */}
            <Grid item xs={12} md={7}>
              <AnimatedSection>
                <Typography className="section-label">Your Inquiry</Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, mb: 5 }}>
                  Tell us about <em>your vision</em>
                </Typography>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{ bgcolor: '#FAF8F3', p: { xs: 3, md: 5 } }}
                >
                  <Grid container spacing={3}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        required
                        label="Your Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        required
                        label="Email Address"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Location / Area in Pune"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        select
                        label="Type of Space"
                        name="spaceType"
                        value={form.spaceType}
                        onChange={handleChange}
                        sx={fieldSx}
                      >
                        {SPACE_TYPES.map((opt) => (
                          <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        select
                        label="Budget Tier"
                        name="budgetTier"
                        value={form.budgetTier}
                        onChange={handleChange}
                        sx={fieldSx}
                      >
                        {BUDGET_TIERS.map((opt) => (
                          <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
                        ))}
                      </TextField>
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Approximate Area (sq. ft.)"
                        name="area"
                        value={form.area}
                        onChange={handleChange}
                        placeholder="e.g. 1200 sq. ft."
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        multiline
                        rows={5}
                        required
                        label="Tell us about your project & vision"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Describe your space, what you're looking for, your style preferences, and any specific requirements..."
                        sx={fieldSx}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        endIcon={loading ? <CircularProgress size={16} color="inherit" /> : <ArrowForwardIcon />}
                        sx={{
                          bgcolor: '#C8602A',
                          color: '#FAF8F3',
                          py: 2,
                          fontSize: '0.78rem',
                          letterSpacing: '0.18em',
                          '&:hover': { bgcolor: '#9E4A1E' },
                          '&.Mui-disabled': { bgcolor: '#C4A882' },
                        }}
                      >
                        {loading ? 'Sending...' : 'Send Inquiry'}
                      </Button>
                      <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 2, color: '#9E9189' }}>
                        We respond within 24 hours. Your information is never shared.
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </AnimatedSection>
            </Grid>

            {/* INFO */}
            <Grid item xs={12} md={5}>
              <AnimatedSection delay={0.2}>
                <Box sx={{ position: 'sticky', top: 100 }}>
                  <Typography className="section-label">Get in Touch</Typography>
                  <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' }, mb: 5 }}>
                    Start with a <em>conversation</em>
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, mb: 6 }}>
                    {[
                      { icon: <EmailIcon sx={{ color: '#C8602A' }} />, label: 'Email Us', value: 'studio@kalazenspaces.com', href: 'mailto:studio@kalazenspaces.com' },
                      { icon: <PhoneIcon sx={{ color: '#C8602A' }} />, label: 'Call / WhatsApp', value: '+91 74983 85158', href: 'tel:+917498385158' },
                      { icon: <LocationOnIcon sx={{ color: '#C8602A' }} />, label: 'Based In', value: 'Pune, Maharashtra, India' },
                      { icon: <AccessTimeIcon sx={{ color: '#C8602A' }} />, label: 'Response Time', value: 'Within 24 hours' },
                    ].map((item) => (
                      <Box key={item.label} sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
                        <Box sx={{ mt: 0.3 }}>{item.icon}</Box>
                        <Box>
                          <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9E9189', mb: 0.5 }}>
                            {item.label}
                          </Typography>
                          <Typography
                            variant="body1"
                            {...(item.href ? { component: 'a', href: item.href } : {})}
                            sx={{
                              color: '#2C2A27',
                              fontWeight: 400,
                              textDecoration: 'none',
                              ...(item.href ? { '&:hover': { color: '#C8602A' } } : {}),
                            }}
                          >
                            {item.value}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>

                  <Box sx={{ bgcolor: '#FAF8F3', p: 4, borderLeft: '3px solid #C8602A' }}>
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", serif',
                        fontStyle: 'italic',
                        fontSize: '1.15rem',
                        color: '#2C2A27',
                        lineHeight: 1.7,
                        mb: 2,
                      }}
                    >
                      &ldquo;No commitments, just possibilities. A free 30-minute discovery call to understand your vision and see if we&apos;re the right fit.&rdquo;
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#9E9189', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      — Kalazen Spaces
                    </Typography>
                  </Box>
                </Box>
              </AnimatedSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Snackbar
        open={snack.open}
        autoHideDuration={6000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          severity={snack.severity}
          sx={{ borderRadius: 0 }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}

InquiriesPage.getLayout = (page) => <Layout>{page}</Layout>;
