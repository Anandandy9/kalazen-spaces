import path from 'path';
import fs from 'fs';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_OWNER = process.env.GITHUB_OWNER;
const GITHUB_REPO = process.env.GITHUB_REPO;
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || 'main';
const DATA_PATH = 'data/projects.json';

const GH_HEADERS = {
  Authorization: `Bearer ${GITHUB_TOKEN}`,
  Accept: 'application/vnd.github.v3+json',
  'Content-Type': 'application/json',
};

// Read projects from the local deployed file (fast, no network)
export function readProjectsLocal() {
  const filePath = path.join(process.cwd(), DATA_PATH);
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return [];
  }
}

// Fetch the current file SHA + content from GitHub (needed before every write)
async function fetchGitHubFile() {
  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${DATA_PATH}?ref=${GITHUB_BRANCH}`;
  const res = await fetch(url, { headers: GH_HEADERS });
  if (!res.ok) throw new Error(`GitHub fetch failed: ${res.status} ${await res.text()}`);
  const data = await res.json();
  const content = JSON.parse(Buffer.from(data.content, 'base64').toString('utf-8'));
  return { sha: data.sha, projects: content };
}

// Commit the updated projects array to GitHub (triggers Vercel redeploy)
export async function commitProjects(projects, message) {
  const { sha } = await fetchGitHubFile();
  const content = Buffer.from(JSON.stringify(projects, null, 2)).toString('base64');
  const url = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/contents/${DATA_PATH}`;
  const res = await fetch(url, {
    method: 'PUT',
    headers: GH_HEADERS,
    body: JSON.stringify({
      message,
      content,
      sha,
      branch: GITHUB_BRANCH,
    }),
  });
  if (!res.ok) throw new Error(`GitHub commit failed: ${res.status} ${await res.text()}`);
  return res.json();
}

// Read latest projects from GitHub directly (for admin panel — bypasses deploy cache)
export async function readProjectsGitHub() {
  const { projects } = await fetchGitHubFile();
  return projects;
}
