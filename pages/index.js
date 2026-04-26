import { useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box, Container, Grid, Typography, Button, Chip,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import Layout from '@/components/Layout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

function AnimatedSection({ children, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: fadeUp.hidden,
        visible: { ...fadeUp.visible, transition: { ...fadeUp.visible.transition, delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

const STATS = [
  { value: '10+', label: 'Projects Delivered' },
  { value: '3', label: 'Design Tiers' },
  { value: 'B.Arch', label: 'Qualified Architect' },
  { value: 'Pune', label: 'Based & Serving' },
];

const PHILOSOPHY = [
  {
    num: '01',
    title: 'Function Before Flourish',
    body: 'Every design decision starts with how you actually live — your routines, habits, needs — before aesthetics enter the conversation.',
  },
  {
    num: '02',
    title: 'Budget Is Not a Barrier',
    body: 'Good design is a matter of intention, not investment. What changes with budget is the material — the thought never compromises.',
  },
  {
    num: '03',
    title: 'Your Space, Your Story',
    body: "I don't design spaces that belong in a catalogue. I design spaces that belong to you. Every project begins with listening.",
  },
];

export default function HomePage({ featuredProjects }) {
  return (
    <>
      <Head>
        <title>Kalazen Spaces — Interior Design Studio, Pune</title>
        <meta name="description" content="Artful interiors rooted in calm. Kalazen Spaces — where Kala (art) meets Zen (tranquility)." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* HERO */}
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          minHeight: 600,
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          bgcolor: '#1A1916',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(26,25,22,0.85) 0%, rgba(26,25,22,0.5) 60%, rgba(200,96,42,0.15) 100%)',
            zIndex: 1,
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(122,155,138,0.18) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 20%, rgba(200,96,42,0.12) 0%, transparent 50%),
              radial-gradient(ellipse at 60% 80%, rgba(196,168,130,0.1) 0%, transparent 40%)
            `,
          }}
        />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, px: { xs: 3, md: 8 } }}>
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <Typography
              sx={{
                fontSize: '0.7rem',
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: '#C8602A',
                mb: 3,
                fontFamily: '"DM Sans", sans-serif',
              }}
            >
              Interior Design Studio · Pune
            </Typography>
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: '2.8rem', sm: '4rem', md: '5.5rem', lg: '6.5rem' }, color: '#FAF8F3', lineHeight: 1.0, mb: 1 }}
            >
              Spaces born
            </Typography>
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: '2.8rem', sm: '4rem', md: '5.5rem', lg: '6.5rem' }, color: '#FAF8F3', fontStyle: 'italic', lineHeight: 1.0, mb: 1 }}
            >
              from structure,
            </Typography>
            <Typography
              variant="h1"
              sx={{ fontSize: { xs: '2.8rem', sm: '4rem', md: '5.5rem', lg: '6.5rem' }, color: '#C8602A', fontStyle: 'italic', lineHeight: 1.05, mb: 4 }}
            >
              refined by art.
            </Typography>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}>
            <Typography
              variant="body1"
              sx={{ color: 'rgba(250,248,243,0.72)', maxWidth: 480, mb: 5, fontSize: { xs: '1rem', md: '1.05rem' }, lineHeight: 1.9 }}
            >
              An architect by training, an interior designer by passion — bringing the
              precision of built form and the warmth of curated living to every project.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Link href="/inquiries" passHref>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 4, py: 1.5, fontSize: '0.75rem', letterSpacing: '0.15em', '&:hover': { bgcolor: '#9E4A1E' } }}
                >
                  Book Free Consultation
                </Button>
              </Link>
              <Link href="/projects" passHref>
                <Button
                  variant="outlined"
                  sx={{ color: '#FAF8F3', borderColor: 'rgba(250,248,243,0.4)', px: 4, py: 1.5, fontSize: '0.75rem', letterSpacing: '0.15em', '&:hover': { borderColor: '#FAF8F3', bgcolor: 'rgba(250,248,243,0.05)' } }}
                >
                  View Portfolio
                </Button>
              </Link>
            </Box>
          </motion.div>
        </Container>
        <Box sx={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
            <Box sx={{ width: 1, height: 56, bgcolor: 'rgba(250,248,243,0.25)', mx: 'auto' }} />
          </motion.div>
        </Box>
      </Box>

      {/* STATS BAR */}
      <Box sx={{ bgcolor: '#2C2A27', py: 3 }}>
        <Container maxWidth="xl">
          <Grid container>
            {STATS.map((stat, i) => (
              <Grid
                key={stat.label}
                item xs={6} md={3}
                sx={{
                  textAlign: 'center',
                  py: 2,
                  borderRight: { md: i < 3 ? '1px solid rgba(250,248,243,0.1)' : 'none' },
                  borderBottom: { xs: i < 2 ? '1px solid rgba(250,248,243,0.1)' : 'none', md: 'none' },
                }}
              >
                <AnimatedSection delay={i * 0.1}>
                  <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: { xs: '2rem', md: '2.5rem' }, color: '#C8602A', fontWeight: 300, lineHeight: 1 }}>
                    {stat.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.62rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(250,248,243,0.45)', mt: 0.5 }}>
                    {stat.label}
                  </Typography>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FEATURED PROJECTS */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 3 }}>
              <Box>
                <Typography className="section-label">Featured Work</Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3.2rem' }, color: '#2C2A27' }}>
                  Spaces we&apos;ve<br /><em>brought to life</em>
                </Typography>
              </Box>
              <Link href="/projects" passHref>
                <Button
                  variant="outlined"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ color: '#C8602A', borderColor: '#C8602A', fontSize: '0.72rem', letterSpacing: '0.12em', '&:hover': { bgcolor: '#C8602A', color: '#FAF8F3' } }}
                >
                  View All Projects
                </Button>
              </Link>
            </Box>
          </AnimatedSection>
          {featuredProjects && featuredProjects.length > 0 ? (
            <Grid container spacing={3}>
              {featuredProjects.slice(0, 4).map((project, i) => (
                <Grid key={project._id} item xs={12} md={i === 0 ? 7 : 5}>
                  <AnimatedSection delay={i * 0.15}>
                    <ProjectCard project={project} large={i === 0} />
                  </AnimatedSection>
                </Grid>
              ))}
            </Grid>
          ) : (
            <FeaturedPlaceholders />
          )}
        </Container>
      </Box>

      {/* DESIGN PHILOSOPHY */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#F0EBE4' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography className="section-label" sx={{ textAlign: 'center' }}>Design Philosophy</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, textAlign: 'center', mb: 8 }}>
              The way we <em>think</em>
            </Typography>
          </AnimatedSection>
          <Grid container spacing={4}>
            {PHILOSOPHY.map((p, i) => (
              <Grid item xs={12} md={4} key={p.num}>
                <AnimatedSection delay={i * 0.15}>
                  <Box
                    sx={{
                      position: 'relative',
                      p: 5,
                      bgcolor: '#FAF8F3',
                      height: '100%',
                      borderTop: '2px solid transparent',
                      transition: 'border-color 0.3s',
                      '&:hover': { borderTopColor: '#C8602A' },
                    }}
                  >
                    <Typography
                      sx={{
                        position: 'absolute', top: 16, right: 20,
                        fontFamily: '"Cormorant Garamond", serif', fontSize: '5rem',
                        fontWeight: 300, color: 'rgba(200,96,42,0.07)', lineHeight: 1, userSelect: 'none',
                      }}
                    >
                      {p.num}
                    </Typography>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C8602A', mb: 2 }}>
                      {p.num}
                    </Typography>
                    <Typography variant="h4" sx={{ fontSize: '1.4rem', color: '#2C2A27', mb: 2 }}>{p.title}</Typography>
                    <Typography variant="body1" sx={{ color: '#7A7269', lineHeight: 1.85 }}>{p.body}</Typography>
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* HOW WE WORK */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography className="section-label" sx={{ textAlign: 'center' }}>The Process</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, textAlign: 'center', mb: 8 }}>
              How we <em>work together</em>
            </Typography>
          </AnimatedSection>
          <Grid container>
            {[
              { num: '01', title: 'Discovery Call', desc: 'A free 30-minute conversation to understand your space, vision, lifestyle, and budget. No obligations.' },
              { num: '02', title: 'Concept & Proposal', desc: 'We present a design direction — mood boards, material palette, layout concepts — aligned to your brief.' },
              { num: '03', title: 'Design & Detailing', desc: 'Full drawings, 3D visualisations, material finalisation, and vendor coordination handled by us.' },
              { num: '04', title: 'Execution & Handover', desc: 'On-site supervision through implementation, quality checks, and a final walkthrough with you.' },
            ].map((step, i) => (
              <Grid item xs={12} sm={6} md={3} key={step.num}>
                <AnimatedSection delay={i * 0.12}>
                  <Box
                    sx={{
                      p: { xs: 3, md: 4 },
                      borderLeft: { sm: i > 0 ? '1px solid #E0D8CF' : 'none' },
                      borderTop: { xs: i > 0 ? '1px solid #E0D8CF' : 'none', sm: 'none' },
                      height: '100%',
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '3.5rem', color: 'rgba(200,96,42,0.18)', lineHeight: 1, mb: 2 }}>
                      {step.num}
                    </Typography>
                    <Typography variant="h5" sx={{ fontSize: '0.95rem', color: '#2C2A27', mb: 2, letterSpacing: '0.03em' }}>{step.title}</Typography>
                    <Typography variant="body2" sx={{ color: '#7A7269', lineHeight: 1.8 }}>{step.desc}</Typography>
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: { xs: 10, md: 16 }, bgcolor: '#2C2A27', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(200,96,42,0.12) 0%, transparent 70%)' }} />
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <AnimatedSection>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: { xs: '1rem', md: '1.15rem' }, color: 'rgba(250,248,243,0.5)', mb: 3 }}>
              &ldquo;Every space has a story waiting to be told.&rdquo;
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, color: '#FAF8F3', mb: 1 }}>
              Ready to transform
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.8rem' }, color: '#C8602A', fontStyle: 'italic', mb: 5 }}>
              your space?
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(250,248,243,0.6)', mb: 5, maxWidth: 400, mx: 'auto' }}>
              Let&apos;s start with a conversation. No commitments, just possibilities.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/inquiries" passHref>
                <Button
                  variant="contained"
                  sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 5, py: 1.8, fontSize: '0.75rem', letterSpacing: '0.18em', '&:hover': { bgcolor: '#9E4A1E' } }}
                >
                  Book a Free Consultation
                </Button>
              </Link>
              <Link href="/projects" passHref>
                <Button
                  variant="outlined"
                  sx={{ color: '#FAF8F3', borderColor: 'rgba(250,248,243,0.3)', px: 5, py: 1.8, fontSize: '0.75rem', letterSpacing: '0.18em', '&:hover': { borderColor: '#FAF8F3' } }}
                >
                  View Portfolio
                </Button>
              </Link>
            </Box>
          </AnimatedSection>
        </Container>
      </Box>
    </>
  );
}

function ProjectCard({ project, large }) {
  return (
    <Link href={`/projects#${project._id}`} passHref>
      <Box
        sx={{
          position: 'relative',
          cursor: 'pointer',
          overflow: 'hidden',
          bgcolor: '#E8DDD1',
          aspectRatio: large ? '4/3' : '3/4',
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
          <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#D4C9BC' }}>
            <Typography sx={{ color: '#9E9189', fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic' }}>{project.title}</Typography>
          </Box>
        )}
        <Box
          className="proj-overlay"
          sx={{
            position: 'absolute', inset: 0, bgcolor: 'rgba(44,42,39,0.72)',
            opacity: 0, transition: 'opacity 0.4s ease',
            display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', p: 4,
          }}
        >
          <Chip label={project.category} size="small" sx={{ bgcolor: '#C8602A', color: '#FAF8F3', alignSelf: 'flex-start', mb: 1.5, fontSize: '0.62rem' }} />
          <Typography variant="h4" sx={{ color: '#FAF8F3', fontSize: large ? '1.8rem' : '1.4rem', mb: 1 }}>{project.title}</Typography>
          <Typography variant="body2" sx={{ color: 'rgba(250,248,243,0.75)', lineHeight: 1.7 }}>{project.theme}</Typography>
        </Box>
      </Box>
    </Link>
  );
}

function FeaturedPlaceholders() {
  return (
    <Grid container spacing={3}>
      {[
        { title: 'The Calm Studio', category: 'Residential', theme: 'Warm minimalism meets organic textures', large: true, gradient: 'linear-gradient(135deg, #C4A882 0%, #B5A99A 100%)' },
        { title: 'Serene Family Home', category: 'Residential', theme: 'Earthy tones and natural materials', large: false, gradient: 'linear-gradient(135deg, #7A9B8A 0%, #567A69 100%)' },
      ].map((p, i) => (
        <Grid key={i} item xs={12} md={p.large ? 7 : 5}>
          <AnimatedSection delay={i * 0.15}>
            <Box
              sx={{
                position: 'relative',
                aspectRatio: p.large ? '4/3' : '3/4',
                display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
                p: 4, overflow: 'hidden',
              }}
            >
              <Box sx={{ position: 'absolute', inset: 0, background: p.gradient, opacity: 0.5 }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Chip label={p.category} size="small" sx={{ bgcolor: '#C8602A', color: '#FAF8F3', mb: 1.5, fontSize: '0.62rem' }} />
                <Typography variant="h4" sx={{ color: '#2C2A27', fontSize: p.large ? '1.8rem' : '1.4rem', mb: 1 }}>{p.title}</Typography>
                <Typography variant="body2" sx={{ color: '#4A4540' }}>{p.theme}</Typography>
                <Typography variant="caption" sx={{ mt: 2, display: 'block', color: '#9E9189', fontStyle: 'italic' }}>
                  Add projects via the admin panel
                </Typography>
              </Box>
            </Box>
          </AnimatedSection>
        </Grid>
      ))}
    </Grid>
  );
}

export async function getServerSideProps() {
  try {
    const { readProjectsLocal } = await import('@/lib/github');
    const all = readProjectsLocal();
    const featuredProjects = all
      .filter((p) => p.featured)
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      .slice(0, 4);
    return { props: { featuredProjects } };
  } catch {
    return { props: { featuredProjects: [] } };
  }
}

HomePage.getLayout = (page) => <Layout>{page}</Layout>;
