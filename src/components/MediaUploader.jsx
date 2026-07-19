import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Video as VideoIcon, FileWarning } from 'lucide-react';

export default function MediaUploader({ mediaFiles, setMediaFiles, maxFiles = 10 }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleFiles = (files) => {
    setErrorMsg('');
    const validFiles = [];

    const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
    const MAX_VIDEO_SIZE = 15 * 1024 * 1024;

    if (mediaFiles.length + files.length > maxFiles) {
      setErrorMsg(`Maximum of ${maxFiles} media items allowed.`);
      return;
    }

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isImage = file.type.startsWith('image/');
      const isVideo = file.type.startsWith('video/');

      if (!isImage && !isVideo) {
        setErrorMsg(`Invalid file type: ${file.name}. Upload images/videos only.`);
        continue;
      }

      if (isImage && file.size > MAX_IMAGE_SIZE) {
        setErrorMsg(`${file.name} exceeds 5MB limit.`);
        continue;
      }

      if (isVideo && file.size > MAX_VIDEO_SIZE) {
        setErrorMsg(`${file.name} exceeds 15MB limit.`);
        continue;
      }

      validFiles.push({
        id: Math.random().toString(36).substring(2, 9),
        file,
        name: file.name,
        type: isImage ? 'image' : 'video',
        url: URL.createObjectURL(file),
        size: (file.size / (1024 * 1024)).toFixed(2)
      });
    }

    if (validFiles.length > 0) {
      setMediaFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (id, url) => {
    URL.revokeObjectURL(url);
    setMediaFiles((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div style={{ marginTop: '16px', marginBottom: '16px' }}>
      <label>Attach Media Files:</label>

      {/* Drag & Drop Container */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current.click()}
        style={{
          border: `2px dashed ${dragActive ? '#2563eb' : '#cbd5e1'}`,
          borderRadius: '6px',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          backgroundColor: dragActive ? '#eff6ff' : '#f8fafc',
          transition: 'all 0.2s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px'
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          style={{ display: 'none' }}
          onChange={handleInputChange}
        />
        <Upload size={20} style={{ color: '#64748b' }} />
        <div>
          <span style={{ fontSize: '0.85rem', color: '#334155', fontWeight: '500' }}>
            Click to upload or drag files here
          </span>
          <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>
            PNG, JPG, GIF up to 5MB | MP4 up to 15MB
          </p>
        </div>
      </div>

      {errorMsg && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          marginTop: '8px',
          padding: '8px 12px',
          backgroundColor: '#fee2e2',
          borderRadius: '4px',
          border: '1px solid #fca5a5',
          color: '#991b1b',
          fontSize: '0.8rem'
        }}>
          <FileWarning size={14} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Media Previews */}
      {mediaFiles.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(70px, 1fr))',
          gap: '8px',
          marginTop: '12px'
        }}>
          {mediaFiles.map((item) => (
            <div key={item.id} style={{
              position: 'relative',
              borderRadius: '4px',
              overflow: 'hidden',
              aspectRatio: '1',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f1f5f9'
            }}>
              {item.type === 'image' ? (
                <img
                  src={item.url}
                  alt={item.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <video
                  src={item.url}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  muted
                />
              )}
              {/* Overlay Indicator */}
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                backgroundColor: 'rgba(15, 23, 42, 0.75)',
                padding: '2px 4px',
                fontSize: '0.65rem',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                {item.type === 'image' ? <ImageIcon size={9} /> : <VideoIcon size={9} />}
                <span>{item.size}M</span>
              </div>
              {/* Delete Button */}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); removeFile(item.id, item.url); }}
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  backgroundColor: 'rgba(15, 23, 42, 0.7)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '18px',
                  height: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                <X size={10} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
