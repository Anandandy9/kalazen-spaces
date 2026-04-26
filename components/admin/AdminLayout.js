import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { signOut } from 'next-auth/react';
import {
  Box, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText,
  AppBar, Toolbar, Typography, IconButton, useMediaQuery, useTheme, Button,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import HomeIcon from '@mui/icons-material/Home';
import LogoutIcon from '@mui/icons-material/Logout';
import MenuIcon from '@mui/icons-material/Menu';

const DRAWER_WIDTH = 240;

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: <DashboardIcon /> },
  { label: 'All Projects', href: '/admin/projects', icon: <PhotoLibraryIcon /> },
  { label: 'Add Project', href: '/admin/projects/new', icon: <AddPhotoAlternateIcon /> },
];

export default function AdminLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const drawer = (
    <Box sx={{ height: '100%', bgcolor: '#2C2A27', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 3, borderBottom: '1px solid rgba(250,248,243,0.1)' }}>
        <Typography
          sx={{
            fontFamily: '"DM Sans", sans-serif',
            fontSize: '1rem',
            letterSpacing: '0.25em',
            color: '#FAF8F3',
          }}
        >
          KALA<span style={{ color: '#C8602A' }}>Z</span>EN
          <Box component="span" sx={{ fontSize: '0.6rem', letterSpacing: '0.3em', ml: 1, opacity: 0.6 }}>ADMIN</Box>
        </Typography>
      </Box>

      <List sx={{ flexGrow: 1, pt: 2 }}>
        {NAV_ITEMS.map((item) => {
          const active = router.pathname === item.href;
          return (
            <ListItem key={item.href} disablePadding>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                sx={{
                  py: 1.5,
                  px: 3,
                  bgcolor: active ? 'rgba(200,96,42,0.15)' : 'transparent',
                  borderLeft: active ? '3px solid #C8602A' : '3px solid transparent',
                  '&:hover': { bgcolor: 'rgba(250,248,243,0.05)' },
                }}
              >
                <ListItemIcon sx={{ color: active ? '#C8602A' : 'rgba(250,248,243,0.5)', minWidth: 36 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.85rem',
                    color: active ? '#FAF8F3' : 'rgba(250,248,243,0.6)',
                    letterSpacing: '0.03em',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Box sx={{ p: 2, borderTop: '1px solid rgba(250,248,243,0.1)' }}>
        <ListItemButton
          component={Link}
          href="/"
          target="_blank"
          sx={{ py: 1, px: 2, mb: 1, '&:hover': { bgcolor: 'rgba(250,248,243,0.05)' } }}
        >
          <ListItemIcon sx={{ color: 'rgba(250,248,243,0.4)', minWidth: 36 }}><HomeIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="View Site" primaryTypographyProps={{ fontSize: '0.8rem', color: 'rgba(250,248,243,0.5)' }} />
        </ListItemButton>
        <ListItemButton
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          sx={{ py: 1, px: 2, '&:hover': { bgcolor: 'rgba(200,96,42,0.1)' } }}
        >
          <ListItemIcon sx={{ color: 'rgba(250,248,243,0.4)', minWidth: 36 }}><LogoutIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '0.8rem', color: 'rgba(250,248,243,0.5)' }} />
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#F5F1EC' }}>
      {/* Sidebar */}
      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none' } }}
        >
          {drawer}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': { width: DRAWER_WIDTH, border: 'none', position: 'fixed', height: '100vh' },
          }}
        >
          {drawer}
        </Drawer>
      )}

      {/* Main content */}
      <Box sx={{ flexGrow: 1, ml: { md: `${DRAWER_WIDTH}px` }, display: 'flex', flexDirection: 'column' }}>
        {isMobile && (
          <AppBar position="static" elevation={0} sx={{ bgcolor: '#2C2A27' }}>
            <Toolbar>
              <IconButton color="inherit" onClick={() => setMobileOpen(true)} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
              <Typography sx={{ fontFamily: '"DM Sans", sans-serif', letterSpacing: '0.25em', fontSize: '0.95rem' }}>
                KALA<span style={{ color: '#C8602A' }}>Z</span>EN ADMIN
              </Typography>
            </Toolbar>
          </AppBar>
        )}
        <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 } }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
