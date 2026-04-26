import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { getSession } from 'next-auth/react';
import {
  Box, Typography, Button, Table, TableBody, TableCell, TableHead,
  TableRow, Chip, IconButton, Switch, Tooltip, Dialog, DialogTitle,
  DialogContent, DialogActions, Alert, Snackbar, CircularProgress,
} from '@mui/material';
import AdminLayout from '@/components/admin/AdminLayout';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';

export default function AdminProjectsList({ initialProjects }) {
  const [projects, setProjects] = useState(initialProjects);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: '', severity: 'success' });

  const handleToggleFeatured = async (project) => {
    const updated = { ...project, featured: !project.featured };
    setProjects((prev) => prev.map((p) => (p._id === project._id ? updated : p)));
    try {
      await fetch(`/api/projects/${project._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ featured: !project.featured }),
      });
      setSnack({ open: true, message: `${project.title} ${!project.featured ? 'marked as featured' : 'removed from featured'}`, severity: 'success' });
    } catch {
      setProjects((prev) => prev.map((p) => (p._id === project._id ? project : p)));
      setSnack({ open: true, message: 'Failed to update.', severity: 'error' });
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${deleteId}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p._id !== deleteId));
        setSnack({ open: true, message: 'Project deleted.', severity: 'success' });
      } else {
        setSnack({ open: true, message: 'Failed to delete.', severity: 'error' });
      }
    } catch {
      setSnack({ open: true, message: 'Network error.', severity: 'error' });
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const categoryColor = {
    Residential: '#7A9B8A',
    Commercial: '#C4A882',
    Modular: '#B5A99A',
    Premium: '#C8602A',
  };

  return (
    <>
      <Head>
        <title>All Projects — Kalazen Admin</title>
      </Head>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C8602A', mb: 1 }}>
            Content Management
          </Typography>
          <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', color: '#2C2A27', fontWeight: 400 }}>
            All Projects
          </Typography>
          <Typography variant="body2" sx={{ color: '#9E9189', mt: 0.5 }}>
            {projects.length} project{projects.length !== 1 ? 's' : ''} · Toggle the star to mark as featured on the homepage
          </Typography>
        </Box>
        <Link href="/admin/projects/new" passHref>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 3, fontSize: '0.75rem', letterSpacing: '0.1em', '&:hover': { bgcolor: '#9E4A1E' } }}
          >
            Add Project
          </Button>
        </Link>
      </Box>

      {projects.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10, bgcolor: '#FAF8F3', border: '1px solid #E0D8CF' }}>
          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontStyle: 'italic', fontSize: '1.5rem', color: '#B5A99A', mb: 2 }}>
            No projects yet
          </Typography>
          <Typography variant="body2" sx={{ color: '#9E9189', mb: 4 }}>Add your first project to get started.</Typography>
          <Link href="/admin/projects/new" passHref>
            <Button variant="contained" sx={{ bgcolor: '#C8602A', color: '#FAF8F3', '&:hover': { bgcolor: '#9E4A1E' } }}>
              Add First Project
            </Button>
          </Link>
        </Box>
      ) : (
        <Box sx={{ bgcolor: '#FAF8F3', border: '1px solid #E0D8CF', overflow: 'auto' }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: '#F0EBE4' }}>
                {['Cover', 'Title', 'Category', 'Featured', 'Images', 'Videos', 'Actions'].map((h) => (
                  <TableCell
                    key={h}
                    sx={{ fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9E9189', fontWeight: 600, py: 2 }}
                  >
                    {h}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {projects.map((project) => (
                <TableRow
                  key={project._id}
                  sx={{
                    borderBottom: '1px solid #F0EBE4',
                    '&:hover': { bgcolor: '#FAF5EF' },
                    '&:last-child': { borderBottom: 'none' },
                  }}
                >
                  <TableCell sx={{ py: 1.5, pr: 0 }}>
                    <Box
                      sx={{
                        width: 60,
                        height: 48,
                        bgcolor: '#E8DDD1',
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      {project.coverImage ? (
                        <Box
                          component="img"
                          src={project.coverImage}
                          alt={project.title}
                          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <Box sx={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Typography sx={{ fontSize: '0.6rem', color: '#B5A99A' }}>No img</Typography>
                        </Box>
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ fontSize: '0.9rem', color: '#2C2A27', fontWeight: 500 }}>{project.title}</Typography>
                    <Typography variant="caption" sx={{ color: '#9E9189', display: 'block', mt: 0.3 }}>{project.theme}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={project.category}
                      size="small"
                      sx={{ bgcolor: categoryColor[project.category] + '22', color: categoryColor[project.category], fontSize: '0.65rem', border: `1px solid ${categoryColor[project.category]}44` }}
                    />
                  </TableCell>
                  <TableCell>
                    <Tooltip title={project.featured ? 'Remove from featured' : 'Mark as featured'}>
                      <IconButton onClick={() => handleToggleFeatured(project)} size="small">
                        {project.featured
                          ? <StarIcon sx={{ color: '#C8602A', fontSize: '1.2rem' }} />
                          : <StarBorderIcon sx={{ color: '#D4C9BC', fontSize: '1.2rem' }} />
                        }
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ color: '#7A7269', fontSize: '0.85rem' }}>
                      {project.images?.length || 0}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography sx={{ color: '#7A7269', fontSize: '0.85rem' }}>
                      {project.videos?.length || 0}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <Tooltip title="Edit">
                        <IconButton component={Link} href={`/admin/projects/${project._id}`} size="small" sx={{ color: '#7A9B8A' }}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton onClick={() => setDeleteId(project._id)} size="small" sx={{ color: '#E07070' }}>
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      )}

      {/* Delete confirm dialog */}
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)} PaperProps={{ sx: { borderRadius: 0, p: 1 } }}>
        <DialogTitle sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '1.4rem' }}>
          Delete Project?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#7A7269' }}>
            This will permanently delete the project and all associated images and videos. This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={() => setDeleteId(null)} sx={{ color: '#9E9189', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
            Cancel
          </Button>
          <Button
            onClick={handleDelete}
            variant="contained"
            disabled={deleting}
            endIcon={deleting ? <CircularProgress size={14} color="inherit" /> : null}
            sx={{ bgcolor: '#C04040', color: '#FAF8F3', fontSize: '0.75rem', letterSpacing: '0.1em', '&:hover': { bgcolor: '#9E3030' } }}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snack.severity} sx={{ borderRadius: 0 }}>{snack.message}</Alert>
      </Snackbar>
    </>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);
  if (!session || session.user.role !== 'admin') {
    return { redirect: { destination: '/admin/login', permanent: false } };
  }
  try {
    // Read directly from GitHub so admin always sees the latest committed data
    const { readProjectsGitHub } = await import('@/lib/github');
    const projects = await readProjectsGitHub();
    return { props: { initialProjects: projects } };
  } catch {
    // Fallback to local file if GitHub API is unavailable
    const { readProjectsLocal } = await import('@/lib/github');
    return { props: { initialProjects: readProjectsLocal() } };
  }
}

AdminProjectsList.getLayout = (page) => <AdminLayout>{page}</AdminLayout>;
