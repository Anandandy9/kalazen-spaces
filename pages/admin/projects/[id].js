import Head from 'next/head';
import { getSession } from 'next-auth/react';
import { Box, Typography, Alert } from '@mui/material';
import AdminLayout from '@/components/admin/AdminLayout';
import ProjectForm from '@/components/admin/ProjectForm';

export default function EditProjectPage({ project, error }) {
  if (error || !project) {
    return (
      <>
        <Head><title>Edit Project — Kalazen Admin</title></Head>
        <Alert severity="error" sx={{ borderRadius: 0 }}>Project not found.</Alert>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Edit: {project.title} — Kalazen Admin</title>
      </Head>

      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 1 }}>
          Edit Project
        </Typography>
        <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', color: '#2C2A27', fontWeight: 400 }}>
          {project.title}
        </Typography>
        <Typography variant="body2" sx={{ color: '#9E9189', mt: 0.5 }}>
          Update project details, images, and videos.
        </Typography>
      </Box>

      <Box sx={{ bgcolor: '#FAF8F3', border: '1px solid #E0D8CF', p: { xs: 3, md: 5 } }}>
        <ProjectForm project={project} isEdit={true} />
      </Box>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session || session.user.role !== 'admin') {
    return { redirect: { destination: '/admin/login', permanent: false } };
  }

  const { id } = context.params;
  try {
    // Fetch from GitHub so we always get the latest, even if just saved
    const { readProjectsGitHub } = await import('@/lib/github');
    const projects = await readProjectsGitHub();
    const project = projects.find((p) => p._id === id);
    if (!project) return { props: { project: null, error: 'Not found' } };
    return { props: { project } };
  } catch {
    // Fallback to local file
    const { readProjectsLocal } = await import('@/lib/github');
    const project = readProjectsLocal().find((p) => p._id === id) || null;
    return { props: { project, error: project ? null : 'Not found' } };
  }
}

EditProjectPage.getLayout = (page) => <AdminLayout>{page}</AdminLayout>;
