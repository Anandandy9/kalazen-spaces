import { useState } from 'react';
import Head from 'next/head';
import { signIn, getSession } from 'next-auth/react';
import {
  Box, Container, Typography, TextField, Button, Alert, CircularProgress, InputAdornment, IconButton,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import LockIcon from '@mui/icons-material/Lock';

export default function AdminLoginPage({ error }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loginError, setLoginError] = useState(error || null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoginError(null);
    const result = await signIn('credentials', {
      username: form.username,
      password: form.password,
      callbackUrl: '/admin',
      redirect: true,
    });
    if (result?.error) {
      setLoginError('Invalid username or password.');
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
  };

  return (
    <>
      <Head>
        <title>Admin Login — Kalazen Spaces</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: '#2C2A27',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(200,96,42,0.1) 0%, transparent 70%)' }} />

        <Container maxWidth="xs" sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Typography
              sx={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '1.4rem',
                letterSpacing: '0.3em',
                color: '#FAF8F3',
                mb: 1,
              }}
            >
              KALA<span style={{ color: '#C8602A' }}>Z</span>EN
            </Typography>
            <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.25em', color: 'rgba(250,248,243,0.4)', textTransform: 'uppercase' }}>
              Admin Panel
            </Typography>
          </Box>

          <Box sx={{ bgcolor: '#F0EBE4', p: { xs: 3, md: 5 } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
              <LockIcon sx={{ color: '#C8602A', fontSize: '1.2rem' }} />
              <Typography variant="h5" sx={{ fontSize: '1.2rem', color: '#2C2A27', letterSpacing: '0.03em' }}>
                Sign In
              </Typography>
            </Box>

            {loginError && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 0, fontSize: '0.85rem' }}>
                {loginError}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Username"
                name="username"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                required
                autoComplete="username"
                sx={{ ...fieldSx, mb: 3 }}
              />
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPass ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                required
                autoComplete="current-password"
                sx={{ ...fieldSx, mb: 4 }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass((s) => !s)} edge="end" size="small">
                        {showPass ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading}
                endIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
                sx={{
                  bgcolor: '#C8602A',
                  color: '#FAF8F3',
                  py: 1.8,
                  fontSize: '0.78rem',
                  letterSpacing: '0.18em',
                  '&:hover': { bgcolor: '#9E4A1E' },
                  '&.Mui-disabled': { bgcolor: '#C4A882' },
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </Box>
          </Box>

          <Typography sx={{ textAlign: 'center', mt: 3, fontSize: '0.72rem', color: 'rgba(250,248,243,0.3)', letterSpacing: '0.08em' }}>
            © 2025 Kalazen Spaces
          </Typography>
        </Container>
      </Box>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (session) {
    return { redirect: { destination: '/admin', permanent: false } };
  }
  const error = context.query.error || null;
  return { props: { error } };
}
