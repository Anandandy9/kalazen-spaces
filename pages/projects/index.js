import { useState, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box, Container, Grid, Typography, Button, Chip, ToggleButtonGroup, ToggleButton,
  Dialog, DialogContent, IconButton, CircularProgress,
} from '@mui/material';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import CloseIcon from '@mui/icons-material/Close';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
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

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Modular', 'Premium'];

export default function ProjectsPage({ projects }) {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filtered = filter === 'All'
    ? projects
    : projects.filter((p) => p.category === filter);

  const openLightbox = (project, index = 0) => {
    setLightbox(project);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightbox(null);

  const allMedia = lightbox
    ? [...(lightbox.images || []), ...(lightbox.videos || []).map((v) => ({ url: v, type: 'video' }))]
    : [];

  return (
    <>
      <Head>
        <title>Projects — Kalazen Spaces</title>
        <meta name="description" content="Explore our portfolio of residential and commercial interior design projects across Pune." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* HERO */}
      <Box
        sx={{
          pt: { xs: 16, md: 20 },
          pb: { xs: 8, md: 10 },
          bgcolor: '#FAF8F3',
          borderBottom: '1px solid #E0D8CF',
        }}
      >
        <Container maxWidth="xl">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
            <Typography className="section-label">Portfolio</Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', md: '5rem' }, color: '#2C2A27', mb: 2 }}>
              Spaces we&apos;ve<br /><em style={{ color: '#C8602A' }}>brought to life</em>
            </Typography>
            <Typography variant="body1" sx={{ color: '#7A7269', maxWidth: 520, lineHeight: 1.9 }}>
              Each project is a unique collaboration — shaped by the lives, stories, and
              aspirations of the people who call these spaces home.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* FILTER */}
      <Box sx={{ bgcolor: '#FAF8F3', py: 4, borderBottom: '1px solid #E0D8CF', position: 'sticky', top: 64, zIndex: 10, backdropFilter: 'blur(10px)' }}>
        <Container maxWidth="xl">
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => (
              <Button
                key={cat}
                variant={filter === cat ? 'contained' : 'outlined'}
                size="small"
                onClick={() => setFilter(cat)}
                sx={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.12em',
                  px: 2.5,
                  py: 0.8,
                  bgcolor: filter === cat ? '#C8602A' : 'transparent',
                  borderColor: filter === cat ? '#C8602A' : '#D4C9BC',
                  color: filter === cat ? '#FAF8F3' : '#7A7269',
                  '&:hover': {
                    bgcolor: filter === cat ? '#9E4A1E' : 'rgba(200,96,42,0.05)',
                    borderColor: '#C8602A',
                    color: filter === cat ? '#FAF8F3' : '#C8602A',
                  },
                }}
              >
                {cat}
              </Button>
            ))}
          </Box>
        </Container>
      </Box>

      {/* PROJECTS GRID */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          {filtered.length === 0 ? (
            <EmptyState filter={filter} />
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={filter}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Grid container spacing={3}>
                  {filtered.map((project, i) => (
                    <Grid
                      key={project._id}
                      item
                      xs={12}
                      sm={6}
                      lg={i % 5 === 0 ? 8 : 4}
                    >
                      <AnimatedSection delay={Math.min(i * 0.08, 0.4)}>
                        <ProjectCard
                          project={project}
                          large={i % 5 === 0}
                          onOpen={() => openLightbox(project)}
                        />
                      </AnimatedSection>
                    </Grid>
                  ))}
                </Grid>
              </motion.div>
            </AnimatePresence>
          )}
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#F0EBE4', textAlign: 'center' }}>
        <Container maxWidth="sm">
          <AnimatedSection>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 3 }}>
              Love what you see?
            </Typography>
            <Typography variant="body1" sx={{ color: '#7A7269', mb: 5, lineHeight: 1.9 }}>
              Let&apos;s design a space that&apos;s uniquely yours. Book a free discovery call to start.
            </Typography>
            <Link href="/inquiries" passHref>
              <Button
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 5, py: 1.8, fontSize: '0.75rem', letterSpacing: '0.15em', '&:hover': { bgcolor: '#9E4A1E' } }}
              >
                Book a Free Consultation
              </Button>
            </Link>
          </AnimatedSection>
        </Container>
      </Box>

      {/* LIGHTBOX */}
      <Dialog
        open={!!lightbox}
        onClose={closeLightbox}
        maxWidth="lg"
        fullWidth
        PaperProps={{ sx: { bgcolor: '#1A1916', borderRadius: 0, m: { xs: 1, md: 3 } } }}
      >
        <DialogContent sx={{ p: 0, position: 'relative', bgcolor: '#1A1916' }}>
          <IconButton
            onClick={closeLightbox}
            sx={{ position: 'absolute', top: 16, right: 16, zIndex: 10, color: '#FAF8F3', bgcolor: 'rgba(44,42,39,0.5)' }}
          >
            <CloseIcon />
          </IconButton>

          {lightbox && (
            <Box>
              {/* Main media */}
              <Box sx={{ position: 'relative', bgcolor: '#0A0A09', minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {allMedia.length > 0 ? (
                  allMedia[lightboxIndex]?.type === 'video' ? (
                    <Box
                      component="video"
                      src={allMedia[lightboxIndex].url}
                      controls
                      autoPlay
                      sx={{ maxHeight: '70vh', maxWidth: '100%', display: 'block' }}
                    />
                  ) : (
                    <Box
                      component="img"
                      src={allMedia[lightboxIndex]?.url || allMedia[lightboxIndex]}
                      alt={lightbox.title}
                      sx={{ maxHeight: '70vh', maxWidth: '100%', objectFit: 'contain', display: 'block' }}
                    />
                  )
                ) : (
                  <Box sx={{ p: 8, textAlign: 'center' }}>
                    <Typography sx={{ color: 'rgba(250,248,243,0.4)', fontStyle: 'italic', fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem' }}>
                      No images added yet
                    </Typography>
                  </Box>
                )}

                {allMedia.length > 1 && (
                  <>
                    <IconButton
                      onClick={() => setLightboxIndex((i) => (i - 1 + allMedia.length) % allMedia.length)}
                      sx={{ position: 'absolute', left: 8, color: '#FAF8F3', bgcolor: 'rgba(44,42,39,0.6)' }}
                    >
                      <ArrowBackIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => setLightboxIndex((i) => (i + 1) % allMedia.length)}
                      sx={{ position: 'absolute', right: 8, color: '#FAF8F3', bgcolor: 'rgba(44,42,39,0.6)' }}
                    >
                      <ArrowForwardIcon />
                    </IconButton>
                  </>
                )}
              </Box>

              {/* Thumbnails */}
              {allMedia.length > 1 && (
                <Box sx={{ display: 'flex', gap: 1, p: 2, overflowX: 'auto', bgcolor: '#0A0A09' }}>
                  {allMedia.map((m, i) => (
                    <Box
                      key={i}
                      onClick={() => setLightboxIndex(i)}
                      sx={{
                        width: 60,
                        height: 60,
                        flexShrink: 0,
                        cursor: 'pointer',
                        border: lightboxIndex === i ? '2px solid #C8602A' : '2px solid transparent',
                        bgcolor: '#2C2A27',
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      {m?.type === 'video' ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                          <PlayArrowIcon sx={{ color: '#C8602A', fontSize: '1.5rem' }} />
                        </Box>
                      ) : (
                        <Box component="img" src={m?.url || m} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      )}
                    </Box>
                  ))}
                </Box>
              )}

              {/* Project info */}
              <Box sx={{ p: 4, bgcolor: '#1A1916' }}>
                <Chip label={lightbox.category} size="small" sx={{ bgcolor: '#C8602A', color: '#FAF8F3', mb: 2, fontSize: '0.62rem' }} />
                <Typography variant="h3" sx={{ color: '#FAF8F3', fontSize: { xs: '1.8rem', md: '2.2rem' }, mb: 1 }}>
                  {lightbox.title}
                </Typography>
                <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C4A882', fontSize: '1.1rem', mb: 2 }}>
                  {lightbox.theme}
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(250,248,243,0.65)', lineHeight: 1.9 }}>
                  {lightbox.description}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

function ProjectCard({ project, large, onOpen }) {
  return (
    <Box
      id={project._id}
      onClick={onOpen}
      sx={{
        position: 'relative',
        cursor: 'pointer',
        overflow: 'hidden',
        bgcolor: '#E8DDD1',
        aspectRatio: large ? '16/9' : '3/4',
        '&:hover .proj-overlay': { opacity: 1 },
        '&:hover .proj-img': { transform: 'scale(1.06)' },
      }}
    >
      {project.coverImage ? (
        <Box
          component="img"
          className="proj-img"
          src={project.coverImage}
          alt={project.title}
          sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.7s ease' }}
        />
      ) : (
        <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1, bgcolor: '#D4C9BC' }}>
          <Typography sx={{ color: '#9E9189', fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.1rem' }}>
            {project.title}
          </Typography>
        </Box>
      )}

      {project.featured && (
        <Box sx={{ position: 'absolute', top: 16, left: 16, bgcolor: '#C8602A', color: '#FAF8F3', fontSize: '0.6rem', letterSpacing: '0.15em', textTransform: 'uppercase', px: 1.5, py: 0.4 }}>
          Featured
        </Box>
      )}

      {project.videos && project.videos.length > 0 && (
        <Box sx={{ position: 'absolute', top: 16, right: 16, bgcolor: 'rgba(44,42,39,0.7)', borderRadius: '50%', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <PlayArrowIcon sx={{ color: '#FAF8F3', fontSize: '1.2rem' }} />
        </Box>
      )}

      <Box
        className="proj-overlay"
        sx={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(44,42,39,0.9) 0%, rgba(44,42,39,0.3) 50%, transparent 100%)',
          opacity: 0, transition: 'opacity 0.4s ease',
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 4,
        }}
      >
        <Chip label={project.category} size="small" sx={{ bgcolor: '#C8602A', color: '#FAF8F3', alignSelf: 'flex-start', mb: 1.5, fontSize: '0.6rem' }} />
        <Typography variant="h4" sx={{ color: '#FAF8F3', fontSize: large ? '1.8rem' : '1.3rem', mb: 0.5 }}>{project.title}</Typography>
        <Typography
          sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C4A882', fontSize: '1rem', mb: 1 }}
        >
          {project.theme}
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(250,248,243,0.6)', letterSpacing: '0.1em' }}>
          Click to explore
        </Typography>
      </Box>
    </Box>
  );
}

function EmptyState({ filter }) {
  return (
    <Box sx={{ textAlign: 'center', py: 16 }}>
      <Typography
        sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '2rem', color: '#B5A99A', mb: 2 }}
      >
        No {filter !== 'All' ? filter.toLowerCase() : ''} projects yet
      </Typography>
      <Typography variant="body1" sx={{ color: '#9E9189', mb: 4 }}>
        Projects will appear here once added through the admin panel.
      </Typography>
      <Link href="/admin" passHref>
        <Button variant="outlined" sx={{ color: '#C8602A', borderColor: '#C8602A', fontSize: '0.72rem', letterSpacing: '0.12em' }}>
          Go to Admin Panel
        </Button>
      </Link>
    </Box>
  );
}

export async function getServerSideProps() {
  try {
    const { readProjectsLocal } = await import('@/lib/github');
    const projects = readProjectsLocal().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    return { props: { projects } };
  } catch {
    return { props: { projects: [] } };
  }
}

ProjectsPage.getLayout = (page) => <Layout>{page}</Layout>;
