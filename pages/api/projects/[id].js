import { readProjectsLocal, commitProjects } from '@/lib/github';
import { getServerSession } from 'next-auth/next';
import authOptions from '../auth/[...nextauth]';

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { id } = req.query;

  if (req.method === 'GET') {
    const projects = readProjectsLocal();
    const project = projects.find((p) => p._id === id);
    if (!project) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json({ project });
  }

  if (req.method === 'PUT') {
    const projects = readProjectsLocal();
    const index = projects.findIndex((p) => p._id === id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    const updated = { ...projects[index], ...req.body, _id: id, updatedAt: new Date().toISOString() };
    projects[index] = updated;
    await commitProjects(projects, `Update project: ${updated.title}`);
    return res.status(200).json({ project: updated });
  }

  if (req.method === 'DELETE') {
    const projects = readProjectsLocal();
    const project = projects.find((p) => p._id === id);
    if (!project) return res.status(404).json({ error: 'Not found' });
    const filtered = projects.filter((p) => p._id !== id);
    await commitProjects(filtered, `Delete project: ${project.title}`);
    return res.status(200).json({ success: true });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
