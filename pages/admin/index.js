import Head from 'next/head';
import Link from 'next/link';
import { getSession } from 'next-auth/react';
import {
  Box, Grid, Typography, Button, Card, CardContent,
} from '@mui/material';
import AdminLayout from '@/components/admin/AdminLayout';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import StarIcon from '@mui/icons-material/Star';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function AdminDashboard({ stats }) {
  return (
    <>
      <Head>
        <title>Dashboard — Kalazen Admin</title>
      </Head>

      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 1 }}>
          Admin Panel
        </Typography>
        <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', color: '#2C2A27', fontWeight: 400 }}>
          Welcome back
        </Typography>
        <Typography variant="body2" sx={{ color: '#9E9189', mt: 0.5 }}>
          Manage your Kalazen Spaces portfolio and content.
        </Typography>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {[
          { label: 'Total Projects', value: stats.total, icon: <PhotoLibraryIcon />, color: '#C8602A' },
          { label: 'Featured Projects', value: stats.featured, icon: <StarIcon />, color: '#C4A882' },
          { label: 'Residential', value: stats.residential, icon: <PhotoLibraryIcon />, color: '#7A9B8A' },
          { label: 'Commercial', value: stats.commercial, icon: <PhotoLibraryIcon />, color: '#B5A99A' },
        ].map((stat) => (
          <Grid item xs={6} md={3} key={stat.label}>
            <Card sx={{ bgcolor: '#FAF8F3', border: '1px solid #E0D8CF', height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                  <Box sx={{ color: stat.color }}>{stat.icon}</Box>
                  <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9E9189' }}>
                    {stat.label}
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.5rem', color: stat.color, lineHeight: 1 }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick actions */}
      <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9E9189', mb: 3 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={3}>
        {[
          {
            title: 'Add New Project',
            desc: 'Upload photos, videos, and details for a new interior design project.',
            href: '/admin/projects/new',
            icon: <AddPhotoAlternateIcon sx={{ fontSize: '2rem', color: '#C8602A' }} />,
            primary: true,
          },
          {
            title: 'Manage Projects',
            desc: 'Edit, delete, reorder, or toggle featured status on existing projects.',
            href: '/admin/projects',
            icon: <PhotoLibraryIcon sx={{ fontSize: '2rem', color: '#7A9B8A' }} />,
            primary: false,
          },
          {
            title: 'View Live Site',
            href: '/',
            desc: 'See the public-facing website as visitors see it.',
            icon: <StarIcon sx={{ fontSize: '2rem', color: '#C4A882' }} />,
            primary: false,
            external: true,
          },
        ].map((action) => (
          <Grid item xs={12} md={4} key={action.title}>
            <Card
              sx={{
                bgcolor: action.primary ? '#2C2A27' : '#FAF8F3',
                border: action.primary ? 'none' : '1px solid #E0D8CF',
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-2px)' },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box sx={{ mb: 2 }}>{action.icon}</Box>
                <Typography
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: action.primary ? '#FAF8F3' : '#2C2A27',
                    mb: 1,
                  }}
                >
                  {action.title}
                </Typography>
                <Typography variant="body2" sx={{ color: action.primary ? 'rgba(250,248,243,0.6)' : '#9E9189', mb: 3, lineHeight: 1.7 }}>
                  {action.desc}
                </Typography>
                <Link href={action.href} passHref>
                  <Button
                    variant={action.primary ? 'contained' : 'outlined'}
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    target={action.external ? '_blank' : undefined}
                    sx={{
                      bgcolor: action.primary ? '#C8602A' : 'transparent',
                      borderColor: action.primary ? '#C8602A' : '#D4C9BC',
                      color: action.primary ? '#FAF8F3' : '#7A7269',
                      fontSize: '0.7rem',
                      letterSpacing: '0.1em',
                      '&:hover': {
                        bgcolor: action.primary ? '#9E4A1E' : '#C8602A',
                        borderColor: '#C8602A',
                        color: '#FAF8F3',
                      },
                    }}
                  >
                    {action.external ? 'Open Site' : 'Go'}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session || session.user.role !== 'admin') {
    return { redirect: { destination: '/admin/login', permanent: false } };
  }

  let stats = { total: 0, featured: 0, residential: 0, commercial: 0 };
  try {
    const { readProjectsLocal } = await import('@/lib/github');
    const projects = readProjectsLocal();
    stats = {
      total: projects.length,
      featured: projects.filter((p) => p.featured).length,
      residential: projects.filter((p) => p.category === 'Residential').length,
      commercial: projects.filter((p) => p.category === 'Commercial').length,
    };
  } catch {}

  return { props: { stats } };
}

AdminDashboard.getLayout = (page) => <AdminLayout>{page}</AdminLayout>;
