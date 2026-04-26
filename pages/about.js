import { useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box, Container, Grid, Typography, Button, Divider,
} from '@mui/material';
import { motion, useInView } from 'framer-motion';
import Layout from '@/components/Layout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';
import DiamondIcon from '@mui/icons-material/Diamond';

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

const CREDENTIALS = [
  {
    icon: <StarIcon sx={{ color: '#C8602A', fontSize: '1.4rem' }} />,
    heading: 'Academic Foundation',
    title: 'Bachelor of Architecture (B.Arch)',
    sub: '[College Name], Kolhapur',
    body: 'Five years of rigorous architectural education covering spatial design, material science, structural systems, and design theory — the backbone of every interior decision I make.',
  },
  {
    icon: <DiamondIcon sx={{ color: '#C8602A', fontSize: '1.4rem' }} />,
    heading: 'Interior Design Practice',
    title: '10+ Completed Projects · Pune',
    sub: 'Residential interiors across all segments',
    body: "From budget-conscious first homes to premium residences, each project has deepened my understanding of how people actually live — not just how spaces look in photographs.",
  },
  {
    icon: <DiamondIcon sx={{ color: '#C8602A', fontSize: '1.1rem', opacity: 0.5 }} />,
    heading: 'Design Specialisations',
    title: 'Residential · Commercial · Modular',
    sub: '',
    body: 'Expertise in space planning, material selection, modular kitchen and wardrobe design, false ceiling concepts, and lighting design across all budget tiers.',
  },
];

const TIERS = [
  {
    label: 'Essential',
    title: 'Budget Interiors',
    desc: 'Smart, functional design that stretches every rupee without sacrificing the feeling of a well-considered home.',
    features: ['Space planning & layout', 'Material selection guidance', 'Modular furniture recommendations', 'Colour and finish consultation', 'Vendor shortlisting support'],
    popular: false,
    accent: '#7A9B8A',
  },
  {
    label: 'Most Popular',
    title: 'Mid Interiors',
    desc: 'The balance of quality and value — a fully designed home with curated materials, 3D visualisation, and hands-on project management.',
    features: ['Full interior design package', '3D visualisation & walkthroughs', 'Custom furniture & joinery', 'Lighting design', 'Site supervision & coordination'],
    popular: true,
    accent: '#C8602A',
  },
  {
    label: 'Signature',
    title: 'Premium Interiors',
    desc: 'A fully bespoke experience — luxury materials, signature design concepts, and white-glove project delivery from brief to handover.',
    features: ['Bespoke concept design', 'Premium material sourcing', 'Custom millwork & imported finishes', 'Art & accessory curation', 'End-to-end project management'],
    popular: false,
    accent: '#C4A882',
  },
];

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About — Kalazen Spaces</title>
        <meta name="description" content="Kalazen Spaces founder — an architect by training, interior designer by passion. Based in Pune." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* HERO */}
      <Box
        sx={{
          pt: { xs: 16, md: 20 },
          pb: { xs: 10, md: 14 },
          bgcolor: '#FAF8F3',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: { xs: '60%', md: '40%' },
            height: '100%',
            background: 'linear-gradient(135deg, rgba(200,96,42,0.04) 0%, rgba(122,155,138,0.06) 100%)',
            clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)',
          }}
        />
        <Container maxWidth="xl">
          <Grid container spacing={8} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
                <Typography className="section-label">About the Founder</Typography>
                <Typography
                  variant="h1"
                  sx={{ fontSize: { xs: '2.8rem', md: '4rem', lg: '5rem' }, color: '#2C2A27', mb: 3, lineHeight: 1.05 }}
                >
                  Spaces born from
                  <br />
                  <em style={{ color: '#2C2A27' }}>structure,</em>
                  <br />
                  <em style={{ color: '#C8602A' }}>refined by art.</em>
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: '#7A7269', maxWidth: 480, lineHeight: 1.9, fontSize: '1.05rem' }}
                >
                  An architect by training, an interior designer by passion — bringing both
                  the precision of built form and the warmth of curated living to every
                  project at Kalazen Spaces.
                </Typography>
              </motion.div>
            </Grid>

            <Grid item xs={12} md={6}>
              <AnimatedSection delay={0.3}>
                <Box
                  sx={{
                    aspectRatio: '3/4',
                    maxWidth: 440,
                    mx: 'auto',
                    bgcolor: '#E8DDD1',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '1px solid #D4C9BC',
                  }}
                >
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", serif',
                        fontStyle: 'italic',
                        color: '#B5A99A',
                        fontSize: '1rem',
                      }}
                    >
                      Replace with your professional photo
                    </Typography>
                    <Typography
                      sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C4A882', fontSize: '0.85rem' }}
                    >
                      Recommended: 600 × 800 px · Warm, natural light
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      p: 3,
                      background: 'linear-gradient(transparent, rgba(44,42,39,0.5))',
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', color: '#FAF8F3', fontSize: '1.2rem' }}>
                      Founder, Kalazen Spaces
                    </Typography>
                    <Typography sx={{ fontSize: '0.72rem', letterSpacing: '0.12em', color: 'rgba(250,248,243,0.7)', textTransform: 'uppercase' }}>
                      B.Arch · Interior Designer · Pune
                    </Typography>
                  </Box>
                </Box>
              </AnimatedSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* STATS */}
      <Box sx={{ bgcolor: '#2C2A27', py: 4 }}>
        <Container maxWidth="xl">
          <Grid container>
            {[
              { value: '10+', label: 'Projects Delivered' },
              { value: '3', label: 'Design Tiers' },
              { value: 'B.Arch', label: 'Qualified Architect' },
              { value: 'Pune', label: 'Based & Serving' },
            ].map((stat, i) => (
              <Grid
                key={stat.label}
                item xs={6} md={3}
                sx={{
                  textAlign: 'center', py: 2,
                  borderRight: { md: i < 3 ? '1px solid rgba(250,248,243,0.1)' : 'none' },
                  borderBottom: { xs: i < 2 ? '1px solid rgba(250,248,243,0.1)' : 'none', md: 'none' },
                }}
              >
                <AnimatedSection delay={i * 0.1}>
                  <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: { xs: '2rem', md: '2.5rem' }, color: '#C8602A', fontWeight: 300 }}>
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

      {/* THE STORY */}
      <Box sx={{ py: { xs: 10, md: 16 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          <Grid container spacing={10} alignItems="flex-start">
            <Grid item xs={12} md={5}>
              <AnimatedSection>
                <Typography className="section-label">The Story</Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' }, mb: 2, lineHeight: 1.1 }}>
                  From blueprints to
                  <br />
                  <em style={{ color: '#C8602A' }}>beautiful interiors.</em>
                </Typography>
              </AnimatedSection>
            </Grid>

            <Grid item xs={12} md={7}>
              <AnimatedSection delay={0.15}>
                <Typography variant="body1" sx={{ color: '#4A4540', mb: 4, lineHeight: 1.9 }}>
                  Architecture taught me to think in structures — to understand how a room breathes,
                  how natural light travels through a space, how proportions determine the way a
                  person feels the moment they walk through a door. My years studying at{' '}
                  <Box component="span" sx={{ fontWeight: 600, color: '#C8602A' }}>[College Name], Kolhapur</Box>{' '}
                  gave me not just a degree, but a fundamental respect for the relationship between
                  form and the people who inhabit it.
                </Typography>

                <Box
                  sx={{
                    borderLeft: '3px solid #C8602A',
                    pl: 4,
                    py: 1,
                    my: 5,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontStyle: 'italic',
                      fontSize: { xs: '1.2rem', md: '1.4rem' },
                      color: '#2C2A27',
                      lineHeight: 1.7,
                    }}
                  >
                    &ldquo;Every space has a story waiting to be told. My job is to listen to the people
                    who will live in it — and then give that story the design it deserves.&rdquo;
                  </Typography>
                </Box>

                <Typography variant="body1" sx={{ color: '#4A4540', mb: 3, lineHeight: 1.9 }}>
                  After completing my Bachelor of Architecture, I realised that the spaces people
                  come home to every day — their bedrooms, living rooms, kitchens — deserved the same
                  depth of thought that goes into designing a building. That realisation brought me
                  to interior design, and eventually to founding{' '}
                  <Box component="span" sx={{ fontWeight: 600 }}>Kalazen Spaces</Box>{' '}
                  in Pune.
                </Typography>

                <Typography variant="body1" sx={{ color: '#4A4540', mb: 3, lineHeight: 1.9 }}>
                  The name itself says it all.{' '}
                  <Box component="span" sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#C8602A' }}>Kala</Box>{' '}
                  — the art, the craft, the human touch.{' '}
                  <Box component="span" sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', color: '#7A9B8A' }}>Zen</Box>{' '}
                  — the calm, the intention, the purposeful silence in a well-designed room. Together,
                  they represent what I believe every space should feel like: artful, yet serene.
                  Considered, yet completely personal.
                </Typography>

                <Typography variant="body1" sx={{ color: '#4A4540', lineHeight: 1.9 }}>
                  Across{' '}
                  <Box component="span" sx={{ fontWeight: 600, color: '#2C2A27' }}>10+ projects</Box>{' '}
                  — spanning compact urban apartments to expansive independent homes — I have worked
                  with families, couples, and professionals across Pune to create spaces that genuinely
                  reflect who they are. Whether the budget is modest or the brief is premium, the
                  standard of thought I bring to each project never changes.
                </Typography>
              </AnimatedSection>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* CREDENTIALS */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#F0EBE4' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography className="section-label">Credentials & Background</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 8 }}>
              Built on a strong <em>foundation</em>
            </Typography>
          </AnimatedSection>

          {CREDENTIALS.map((cred, i) => (
            <AnimatedSection key={cred.heading} delay={i * 0.1}>
              <Box sx={{ mb: i < CREDENTIALS.length - 1 ? 0 : 0 }}>
                <Box sx={{ display: 'flex', gap: 4, py: 6, flexDirection: { xs: 'column', md: 'row' } }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, minWidth: { md: 300 } }}>
                    <Box sx={{ mt: 0.3 }}>{cred.icon}</Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 1 }}>
                        {cred.heading}
                      </Typography>
                      <Typography variant="h5" sx={{ fontSize: '1.3rem', color: '#2C2A27', mb: 0.5, fontFamily: '"Cormorant Garamond", serif', fontWeight: 400 }}>
                        {cred.title}
                      </Typography>
                      {cred.sub && (
                        <Typography variant="body2" sx={{ color: '#9E9189', fontSize: '0.85rem' }}>{cred.sub}</Typography>
                      )}
                    </Box>
                  </Box>
                  <Typography variant="body1" sx={{ color: '#7A7269', lineHeight: 1.9, maxWidth: 560 }}>
                    {cred.body}
                  </Typography>
                </Box>
                {i < CREDENTIALS.length - 1 && <Divider sx={{ borderColor: '#D4C9BC' }} />}
              </Box>
            </AnimatedSection>
          ))}
        </Container>
      </Box>

      {/* DESIGN PHILOSOPHY */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography className="section-label">Design Philosophy</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 8 }}>
              The principles that <em>guide every project</em>
            </Typography>
          </AnimatedSection>

          <Grid container spacing={4}>
            {[
              {
                num: '01',
                title: 'Function Before Flourish',
                body: "Beautiful spaces that don't work for the people in them are just expensive photographs. Every design decision I make starts with how you actually live — your routines, your habits, your needs — before aesthetics enter the conversation.",
              },
              {
                num: '02',
                title: 'Budget Is Not a Barrier',
                body: 'Good design is a matter of intention, not investment. I have transformed spaces on tight budgets that feel more considered than many premium projects. What changes with budget is the material — the thought never compromises.',
              },
              {
                num: '03',
                title: 'Your Space, Your Story',
                body: "I don't design spaces that look like they belong in a catalogue. I design spaces that look like they belong to you. Every project begins with listening — deeply — before a single line is drawn.",
              },
            ].map((p, i) => (
              <Grid item xs={12} md={4} key={p.num}>
                <AnimatedSection delay={i * 0.15}>
                  <Box
                    sx={{
                      position: 'relative',
                      p: { xs: 4, md: 5 },
                      bgcolor: '#F0EBE4',
                      height: '100%',
                      borderTop: '2px solid transparent',
                      transition: 'border-color 0.3s, background-color 0.3s',
                      '&:hover': { borderTopColor: '#C8602A', bgcolor: '#EAE4DC' },
                    }}
                  >
                    <Typography
                      sx={{
                        position: 'absolute', top: 16, right: 20,
                        fontFamily: '"Cormorant Garamond", serif', fontSize: '5.5rem',
                        fontWeight: 300, color: 'rgba(200,96,42,0.07)', lineHeight: 1, userSelect: 'none',
                      }}
                    >
                      {p.num}
                    </Typography>
                    <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C8602A', mb: 2 }}>
                      {p.num}
                    </Typography>
                    <Typography variant="h4" sx={{ fontSize: '1.4rem', color: '#2C2A27', mb: 3 }}>{p.title}</Typography>
                    <Typography variant="body1" sx={{ color: '#7A7269', lineHeight: 1.9 }}>{p.body}</Typography>
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* HOW WE WORK */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#2C2A27' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography sx={{ fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 2 }}>
              How We Work
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, color: '#FAF8F3', mb: 8 }}>
              Your journey, <em>step by step</em>
            </Typography>
          </AnimatedSection>

          <Grid container spacing={0}>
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
                      borderLeft: { sm: i > 0 ? '1px solid rgba(250,248,243,0.1)' : 'none' },
                      borderTop: { xs: i > 0 ? '1px solid rgba(250,248,243,0.08)' : 'none', sm: 'none' },
                      height: '100%',
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '3.5rem', color: 'rgba(200,96,42,0.25)', lineHeight: 1, mb: 2 }}>
                      {step.num}
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: '#FAF8F3', mb: 2, fontFamily: '"DM Sans", sans-serif', letterSpacing: '0.03em', fontWeight: 500 }}>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(250,248,243,0.55)', lineHeight: 1.8 }}>{step.desc}</Typography>
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* WHO WE DESIGN FOR — TIERS */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#FAF8F3' }}>
        <Container maxWidth="xl">
          <AnimatedSection>
            <Typography className="section-label" sx={{ textAlign: 'center' }}>Who We Design For</Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, textAlign: 'center', mb: 8 }}>
              A tier for <em>every vision</em>
            </Typography>
          </AnimatedSection>

          <Grid container spacing={3}>
            {TIERS.map((tier, i) => (
              <Grid item xs={12} md={4} key={tier.title}>
                <AnimatedSection delay={i * 0.15}>
                  <Box
                    sx={{
                      p: { xs: 4, md: 5 },
                      height: '100%',
                      bgcolor: tier.popular ? '#2C2A27' : '#F0EBE4',
                      position: 'relative',
                      borderTop: `3px solid ${tier.accent}`,
                      transition: 'transform 0.3s',
                      '&:hover': { transform: 'translateY(-4px)' },
                    }}
                  >
                    {tier.popular && (
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 20,
                          right: 20,
                          bgcolor: '#C8602A',
                          color: '#FAF8F3',
                          fontSize: '0.6rem',
                          letterSpacing: '0.18em',
                          textTransform: 'uppercase',
                          px: 1.5,
                          py: 0.5,
                        }}
                      >
                        Most Popular
                      </Box>
                    )}
                    <Typography
                      sx={{
                        fontSize: '0.65rem',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color: tier.accent,
                        mb: 2,
                      }}
                    >
                      {tier.label}
                    </Typography>
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: '1.8rem',
                        color: tier.popular ? '#FAF8F3' : '#2C2A27',
                        mb: 2,
                      }}
                    >
                      {tier.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: tier.popular ? 'rgba(250,248,243,0.65)' : '#7A7269',
                        mb: 4,
                        lineHeight: 1.8,
                      }}
                    >
                      {tier.desc}
                    </Typography>
                    <Divider sx={{ borderColor: tier.popular ? 'rgba(250,248,243,0.1)' : '#D4C9BC', mb: 3 }} />
                    {tier.features.map((f) => (
                      <Box key={f} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                        <Box
                          sx={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            bgcolor: tier.accent,
                            flexShrink: 0,
                            mt: 0.2,
                          }}
                        />
                        <Typography
                          variant="body2"
                          sx={{
                            color: tier.popular ? 'rgba(250,248,243,0.75)' : '#4A4540',
                            fontSize: '0.88rem',
                          }}
                        >
                          {f}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </AnimatedSection>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: { xs: 10, md: 14 }, bgcolor: '#F0EBE4', textAlign: 'center' }}>
        <Container maxWidth="sm">
          <AnimatedSection>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3rem' }, mb: 3 }}>
              Ready to transform <em>your space?</em>
            </Typography>
            <Typography variant="body1" sx={{ color: '#7A7269', mb: 5, lineHeight: 1.9 }}>
              Let&apos;s start with a conversation. No commitments, just possibilities.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/inquiries" passHref>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 5, py: 1.8, fontSize: '0.75rem', letterSpacing: '0.15em', '&:hover': { bgcolor: '#9E4A1E' } }}
                >
                  Book a Free Consultation
                </Button>
              </Link>
              <Link href="/projects" passHref>
                <Button
                  variant="outlined"
                  sx={{ color: '#C8602A', borderColor: '#C8602A', px: 5, py: 1.8, fontSize: '0.75rem', letterSpacing: '0.15em', '&:hover': { bgcolor: '#C8602A', color: '#FAF8F3' } }}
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

AboutPage.getLayout = (page) => <Layout>{page}</Layout>;
