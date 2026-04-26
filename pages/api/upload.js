import { v2 as cloudinary } from 'cloudinary';
import { getServerSession } from 'next-auth/next';
import authOptions from './auth/[...nextauth]';
import formidable from 'formidable';
import fs from 'fs';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = await getServerSession(req, res, authOptions);
  if (!session || session.user.role !== 'admin') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const form = formidable({ maxFileSize: 50 * 1024 * 1024 });

  const [fields, files] = await new Promise((resolve, reject) => {
    form.parse(req, (err, fields, files) => {
      if (err) reject(err);
      else resolve([fields, files]);
    });
  });

  const file = files.file?.[0] || files.file;
  if (!file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const isVideo = file.mimetype?.startsWith('video/');
  const folder = 'kalazen-spaces';

  const result = await cloudinary.uploader.upload(file.filepath, {
    folder,
    resource_type: isVideo ? 'video' : 'image',
    transformation: isVideo
      ? undefined
      : [{ width: 1600, height: 1200, crop: 'limit', quality: 'auto', fetch_format: 'auto' }],
  });

  fs.unlinkSync(file.filepath);

  return res.status(200).json({
    url: result.secure_url,
    publicId: result.public_id,
    type: isVideo ? 'video' : 'image',
  });
}
