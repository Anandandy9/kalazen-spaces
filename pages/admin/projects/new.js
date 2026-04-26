import Head from 'next/head';
import { getSession } from 'next-auth/react';
import { Box, Typography } from '@mui/material';
import AdminLayout from '@/components/admin/AdminLayout';
import ProjectForm from '@/components/admin/ProjectForm';

export default function NewProjectPage() {
  return (
    <>
      <Head>
        <title>Add Project — Kalazen Admin</title>
      </Head>

      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 1 }}>
          Add Project
        </Typography>
        <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', color: '#2C2A27', fontWeight: 400 }}>
          New Project
        </Typography>
        <Typography variant="body2" sx={{ color: '#9E9189', mt: 0.5 }}>
          Upload images/videos and fill in the project details.
        </Typography>
      </Box>

      <Box sx={{ bgcolor: '#FAF8F3', border: '1px solid #E0D8CF', p: { xs: 3, md: 5 } }}>
        <ProjectForm isEdit={false} />
      </Box>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session || session.user.role !== 'admin') {
    return { redirect: { destination: '/admin/login', permanent: false } };
  }
  return { props: {} };
}

NewProjectPage.getLayout = (page) => <AdminLayout>{page}</AdminLayout>;
