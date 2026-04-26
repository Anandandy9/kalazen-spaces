import { readProjectsLocal, commitProjects } from '@/lib/github';
import { getServerSession } from 'next-auth/next';
import authOptions from '../auth/[...nextauth]';
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { featured, limit, category } = req.query;
    let projects = readProjectsLocal();

    if (featured === 'true') projects = projects.filter((p) => p.featured);
    if (category) projects = projects.filter((p) => p.category === category);
    projects = projects.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (limit) projects = projects.slice(0, parseInt(limit));

    return res.status(200).json({ projects });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const projects = readProjectsLocal();
    const project = {
      _id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...req.body,
    };
    projects.unshift(project);
    await commitProjects(projects, `Add project: ${project.title}`);
    return res.status(201).json({ project });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
