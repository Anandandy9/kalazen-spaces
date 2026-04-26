import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import {
  Box, Grid, Typography, TextField, Button, MenuItem, Switch, FormControlLabel,
  LinearProgress, Alert, IconButton, Tooltip, Chip,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const CATEGORIES = ['Residential', 'Commercial', 'Modular', 'Premium'];

const INITIAL = {
  title: '',
  theme: '',
  description: '',
  category: 'Residential',
  featured: false,
  order: 0,
};

export default function ProjectForm({ project, isEdit }) {
  const router = useRouter();
  const [form, setForm] = useState(project ? {
    title: project.title || '',
    theme: project.theme || '',
    description: project.description || '',
    category: project.category || 'Residential',
    featured: project.featured || false,
    order: project.order || 0,
  } : INITIAL);

  const [coverImage, setCoverImage] = useState(project?.coverImage || null);
  const [coverPublicId, setCoverPublicId] = useState(project?.coverImagePublicId || null);
  const [images, setImages] = useState(project?.images || []);
  const [videos, setVideos] = useState(project?.videos || []);

  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const coverRef = useRef();
  const imageRef = useRef();
  const videoRef = useRef();

  const uploadFile = async (file) => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (!res.ok) throw new Error('Upload failed');
    return res.json();
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadProgress('Uploading cover image...');
    try {
      const data = await uploadFile(file);
      setCoverImage(data.url);
      setCoverPublicId(data.publicId);
    } catch {
      setError('Failed to upload cover image.');
    } finally {
      setUploading(false);
      setUploadProgress('');
      coverRef.current.value = '';
    }
  };

  const handleImagesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    for (let i = 0; i < files.length; i++) {
      setUploadProgress(`Uploading image ${i + 1} of ${files.length}...`);
      try {
        const data = await uploadFile(files[i]);
        setImages((prev) => [...prev, { url: data.url, publicId: data.publicId, featured: false }]);
      } catch {
        setError(`Failed to upload image ${i + 1}.`);
      }
    }
    setUploading(false);
    setUploadProgress('');
    imageRef.current.value = '';
  };

  const handleVideosUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    for (let i = 0; i < files.length; i++) {
      setUploadProgress(`Uploading video ${i + 1} of ${files.length}...`);
      try {
        const data = await uploadFile(files[i]);
        setVideos((prev) => [...prev, { url: data.url, publicId: data.publicId, featured: false }]);
      } catch {
        setError(`Failed to upload video ${i + 1}.`);
      }
    }
    setUploading(false);
    setUploadProgress('');
    videoRef.current.value = '';
  };

  const removeImage = (index) => setImages((prev) => prev.filter((_, i) => i !== index));
  const removeVideo = (index) => setVideos((prev) => prev.filter((_, i) => i !== index));

  const toggleImageFeatured = (index) => {
    setImages((prev) => prev.map((img, i) => i === index ? { ...img, featured: !img.featured } : img));
  };

  const toggleVideoFeatured = (index) => {
    setVideos((prev) => prev.map((vid, i) => i === index ? { ...vid, featured: !vid.featured } : vid));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = {
        ...form,
        coverImage: coverImage || null,
        coverImagePublicId: coverPublicId || null,
        images,
        videos,
      };
      const url = isEdit ? `/api/projects/${project._id}` : '/api/projects';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        router.push('/admin/projects');
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to save project.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const fieldSx = {
    '& .MuiOutlinedInput-root': {
      bgcolor: '#FAF8F3',
      '& fieldset': { borderColor: '#D4C9BC' },
      '&:hover fieldset': { borderColor: '#C8602A' },
      '&.Mui-focused fieldset': { borderColor: '#C8602A', borderWidth: 1 },
    },
    '& .MuiInputLabel-root.Mui-focused': { color: '#C8602A' },
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 0 }} onClose={() => setError(null)}>{error}</Alert>}
      {uploading && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" sx={{ color: '#C8602A', mb: 1, display: 'block' }}>{uploadProgress}</Typography>
          <LinearProgress sx={{ '& .MuiLinearProgress-bar': { bgcolor: '#C8602A' } }} />
        </Box>
      )}

      <Grid container spacing={4}>
        {/* LEFT: Details */}
        <Grid item xs={12} md={6}>
          <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9E9189', mb: 3 }}>
            Project Details
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField fullWidth required label="Project Title" name="title" value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} sx={fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth required label="Design Theme / Tagline" name="theme" value={form.theme}
                onChange={(e) => setForm((f) => ({ ...f, theme: e.target.value }))}
                placeholder="e.g. Warm minimalism meets organic textures"
                sx={fieldSx} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth select required label="Category" name="category" value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} sx={fieldSx}>
                {CATEGORIES.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Display Order" name="order" type="number" value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: parseInt(e.target.value) || 0 }))}
                helperText="Lower number = shown first"
                sx={fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={6} required label="Project Description"
                name="description" value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                placeholder="Describe the project — the client brief, design approach, materials used, and the final result..."
                sx={fieldSx} />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': { color: '#C8602A' },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: '#C8602A' },
                    }}
                  />
                }
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <StarIcon sx={{ color: form.featured ? '#C8602A' : '#D4C9BC', fontSize: '1rem' }} />
                    <Typography variant="body2" sx={{ color: '#2C2A27' }}>
                      Mark as Featured (shown on homepage)
                    </Typography>
                  </Box>
                }
              />
            </Grid>
          </Grid>
        </Grid>

        {/* RIGHT: Media */}
        <Grid item xs={12} md={6}>
          {/* Cover Image */}
          <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9E9189', mb: 3 }}>
            Cover Image
          </Typography>
          <Box
            sx={{
              aspectRatio: '4/3',
              bgcolor: '#E8DDD1',
              border: '2px dashed #D4C9BC',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              mb: 4,
              '&:hover': { borderColor: '#C8602A' },
            }}
            onClick={() => coverRef.current.click()}
          >
            {coverImage ? (
              <>
                <Box component="img" src={coverImage} sx={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }} />
                <Box
                  sx={{
                    position: 'absolute', inset: 0, bgcolor: 'rgba(44,42,39,0.6)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.3s', '&:hover': { opacity: 1 },
                  }}
                >
                  <CloudUploadIcon sx={{ color: '#FAF8F3', fontSize: '2rem', mb: 1 }} />
                  <Typography sx={{ color: '#FAF8F3', fontSize: '0.8rem' }}>Replace Cover</Typography>
                </Box>
              </>
            ) : (
              <>
                <CloudUploadIcon sx={{ color: '#B5A99A', fontSize: '2.5rem', mb: 1.5 }} />
                <Typography sx={{ color: '#9E9189', fontSize: '0.85rem' }}>Upload Cover Image</Typography>
                <Typography variant="caption" sx={{ color: '#B5A99A', mt: 0.5 }}>Click to browse · Max 10MB</Typography>
              </>
            )}
            <input ref={coverRef} type="file" accept="image/*" hidden onChange={handleCoverUpload} />
          </Box>

          {/* Gallery Images */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9E9189' }}>
              Gallery Images ({images.length})
            </Typography>
            <Button
              size="small"
              startIcon={<CloudUploadIcon />}
              onClick={() => imageRef.current.click()}
              disabled={uploading}
              sx={{ color: '#C8602A', fontSize: '0.7rem', letterSpacing: '0.1em' }}
            >
              Add Images
            </Button>
            <input ref={imageRef} type="file" accept="image/*" multiple hidden onChange={handleImagesUpload} />
          </Box>

          <Grid container spacing={1.5} sx={{ mb: 4 }}>
            {images.map((img, i) => (
              <Grid item xs={4} key={i}>
                <Box sx={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden', bgcolor: '#E8DDD1' }}>
                  <Box component="img" src={img.url} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <Box
                    sx={{
                      position: 'absolute', top: 0, right: 0,
                      display: 'flex', flexDirection: 'column', p: 0.3, gap: 0.3,
                    }}
                  >
                    <Tooltip title={img.featured ? 'Remove from featured' : 'Mark as featured media'}>
                      <IconButton size="small" onClick={() => toggleImageFeatured(i)}
                        sx={{ bgcolor: 'rgba(44,42,39,0.7)', p: 0.5, '&:hover': { bgcolor: 'rgba(200,96,42,0.8)' } }}>
                        {img.featured
                          ? <StarIcon sx={{ color: '#FAD080', fontSize: '0.85rem' }} />
                          : <StarBorderIcon sx={{ color: '#FAF8F3', fontSize: '0.85rem' }} />
                        }
                      </IconButton>
                    </Tooltip>
                    <IconButton size="small" onClick={() => removeImage(i)}
                      sx={{ bgcolor: 'rgba(44,42,39,0.7)', p: 0.5, '&:hover': { bgcolor: 'rgba(192,64,64,0.8)' } }}>
                      <DeleteIcon sx={{ color: '#FAF8F3', fontSize: '0.85rem' }} />
                    </IconButton>
                  </Box>
                  {img.featured && (
                    <Chip label="Featured" size="small"
                      sx={{ position: 'absolute', bottom: 4, left: 4, bgcolor: '#C8602A', color: '#FAF8F3', fontSize: '0.55rem', height: 18 }} />
                  )}
                </Box>
              </Grid>
            ))}
            {images.length === 0 && (
              <Grid item xs={12}>
                <Box
                  onClick={() => imageRef.current.click()}
                  sx={{
                    py: 4, textAlign: 'center', border: '1px dashed #D4C9BC',
                    cursor: 'pointer', '&:hover': { borderColor: '#C8602A' },
                  }}
                >
                  <Typography variant="caption" sx={{ color: '#B5A99A' }}>No gallery images yet. Click to add.</Typography>
                </Box>
              </Grid>
            )}
          </Grid>

          {/* Videos */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography sx={{ fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9E9189' }}>
              Videos ({videos.length})
            </Typography>
            <Button
              size="small"
              startIcon={<CloudUploadIcon />}
              onClick={() => videoRef.current.click()}
              disabled={uploading}
              sx={{ color: '#7A9B8A', fontSize: '0.7rem', letterSpacing: '0.1em' }}
            >
              Add Videos
            </Button>
            <input ref={videoRef} type="file" accept="video/*" multiple hidden onChange={handleVideosUpload} />
          </Box>

          <Grid container spacing={1.5}>
            {videos.map((vid, i) => (
              <Grid item xs={4} key={i}>
                <Box sx={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', bgcolor: '#2C2A27', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PlayArrowIcon sx={{ color: '#C8602A', fontSize: '2rem' }} />
                  <Box
                    sx={{
                      position: 'absolute', top: 0, right: 0,
                      display: 'flex', flexDirection: 'column', p: 0.3, gap: 0.3,
                    }}
                  >
                    <Tooltip title={vid.featured ? 'Remove from featured' : 'Mark as featured media'}>
                      <IconButton size="small" onClick={() => toggleVideoFeatured(i)}
                        sx={{ bgcolor: 'rgba(44,42,39,0.7)', p: 0.5 }}>
                        {vid.featured
                          ? <StarIcon sx={{ color: '#FAD080', fontSize: '0.85rem' }} />
                          : <StarBorderIcon sx={{ color: '#FAF8F3', fontSize: '0.85rem' }} />
                        }
                      </IconButton>
                    </Tooltip>
                    <IconButton size="small" onClick={() => removeVideo(i)}
                      sx={{ bgcolor: 'rgba(44,42,39,0.7)', p: 0.5, '&:hover': { bgcolor: 'rgba(192,64,64,0.8)' } }}>
                      <DeleteIcon sx={{ color: '#FAF8F3', fontSize: '0.85rem' }} />
                    </IconButton>
                  </Box>
                </Box>
              </Grid>
            ))}
            {videos.length === 0 && (
              <Grid item xs={12}>
                <Box
                  onClick={() => videoRef.current.click()}
                  sx={{
                    py: 3, textAlign: 'center', border: '1px dashed #D4C9BC',
                    cursor: 'pointer', '&:hover': { borderColor: '#7A9B8A' },
                  }}
                >
                  <Typography variant="caption" sx={{ color: '#B5A99A' }}>No videos yet. Click to add.</Typography>
                </Box>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>

      {/* Footer actions */}
      <Box sx={{ display: 'flex', gap: 2, mt: 5, pt: 4, borderTop: '1px solid #E0D8CF' }}>
        <Button
          type="submit"
          variant="contained"
          disabled={saving || uploading}
          endIcon={saving ? null : <ArrowForwardIcon />}
          sx={{ bgcolor: '#C8602A', color: '#FAF8F3', px: 4, py: 1.5, fontSize: '0.78rem', letterSpacing: '0.15em', '&:hover': { bgcolor: '#9E4A1E' } }}
        >
          {saving ? 'Saving...' : isEdit ? 'Update Project' : 'Publish Project'}
        </Button>
        <Button
          variant="outlined"
          onClick={() => router.push('/admin/projects')}
          sx={{ color: '#9E9189', borderColor: '#D4C9BC', px: 3, fontSize: '0.75rem', letterSpacing: '0.1em' }}
        >
          Cancel
        </Button>
      </Box>
    </Box>
  );
}
