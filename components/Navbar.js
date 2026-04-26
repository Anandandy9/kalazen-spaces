import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  AppBar, Toolbar, Box, Button, IconButton, Drawer,
  List, ListItem, ListItemButton, ListItemText, useMediaQuery, useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Inquiries', href: '/inquiries' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const isHome = router.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navBg = isHome && !scrolled ? 'transparent' : 'rgba(250,248,243,0.97)';
  const navColor = isHome && !scrolled ? '#FAF8F3' : '#2C2A27';
  const logoAccent = isHome && !scrolled ? '#C8602A' : '#C8602A';

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: navBg,
          backdropFilter: scrolled || !isHome ? 'blur(12px)' : 'none',
          borderBottom: scrolled || !isHome ? '1px solid #E0D8CF' : 'none',
          transition: 'all 0.4s ease',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 6 }, py: 1 }}>
          <Link href="/" passHref>
            <Box
              component="span"
              sx={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: { xs: '1.1rem', md: '1.2rem' },
                fontWeight: 400,
                letterSpacing: '0.28em',
                color: navColor,
                cursor: 'pointer',
                transition: 'color 0.4s',
                userSelect: 'none',
              }}
            >
              KALA<span style={{ color: logoAccent }}>Z</span>EN
              <Box
                component="span"
                sx={{ fontSize: '0.65rem', letterSpacing: '0.35em', ml: 1.5, opacity: 0.7 }}
              >
                SPACES
              </Box>
            </Box>
          </Link>

          {isMobile ? (
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{ color: navColor, transition: 'color 0.4s' }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} passHref>
                  <Button
                    variant="text"
                    sx={{
                      color: navColor,
                      fontSize: '0.72rem',
                      letterSpacing: '0.15em',
                      fontWeight: router.pathname === link.href ? 500 : 400,
                      borderBottom: router.pathname === link.href
                        ? '1px solid #C8602A' : '1px solid transparent',
                      borderRadius: 0,
                      px: 1.5,
                      py: 0.5,
                      minWidth: 'auto',
                      transition: 'all 0.3s',
                      '&:hover': {
                        bgcolor: 'transparent',
                        borderBottom: '1px solid #C8602A',
                        color: '#C8602A',
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              <Link href="/inquiries" passHref>
                <Button
                  variant="outlined"
                  sx={{
                    ml: 2,
                    color: isHome && !scrolled ? '#FAF8F3' : '#C8602A',
                    borderColor: isHome && !scrolled ? 'rgba(250,248,243,0.6)' : '#C8602A',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    px: 3,
                    py: 1,
                    '&:hover': {
                      bgcolor: '#C8602A',
                      borderColor: '#C8602A',
                      color: '#FAF8F3',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  Book Consultation
                </Button>
              </Link>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 280, height: '100%', bgcolor: '#FAF8F3', p: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Box
              sx={{
                fontFamily: '"DM Sans", sans-serif',
                fontSize: '1rem',
                letterSpacing: '0.28em',
                color: '#2C2A27',
              }}
            >
              KALA<span style={{ color: '#C8602A' }}>Z</span>EN
            </Box>
            <IconButton onClick={() => setDrawerOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
          <List disablePadding>
            {NAV_LINKS.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={link.href}
                  onClick={() => setDrawerOpen(false)}
                  sx={{
                    py: 2,
                    borderBottom: '1px solid #E8DDD1',
                    color: router.pathname === link.href ? '#C8602A' : '#2C2A27',
                  }}
                >
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: '1.4rem',
                      fontWeight: 300,
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Box sx={{ mt: 4 }}>
            <Link href="/inquiries" passHref>
              <Button
                fullWidth
                variant="contained"
                onClick={() => setDrawerOpen(false)}
                sx={{ bgcolor: '#C8602A', color: '#FAF8F3', '&:hover': { bgcolor: '#9E4A1E' } }}
              >
                Book a Free Consultation
              </Button>
            </Link>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
