import React, { useState, useEffect, useMemo } from 'react';
import confetti from 'canvas-confetti';
import MediaUploader from './components/MediaUploader';
import ValidationStatus from './components/ValidationStatus';
import SocialPreview from './components/SocialPreview';
import { validatePost } from './utils/validators';

export default function App() {
  const [selectedPlatforms, setSelectedPlatforms] = useState(['twitter']);
  const [postContent, setPostContent] = useState('');
  const [mediaFiles, setMediaFiles] = useState([]);
  const [history, setHistory] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');

  // Run validation
  const validationResults = useMemo(() => {
    return validatePost(postContent, mediaFiles);
  }, [postContent, mediaFiles]);

  // Check if selected platforms are valid
  const isComposerValid = useMemo(() => {
    if (selectedPlatforms.length === 0) return false;
    return selectedPlatforms.every(platform => validationResults[platform]?.valid);
  }, [selectedPlatforms, validationResults]);

  const handlePlatformToggle = (platform) => {
    setSelectedPlatforms(prev => 
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handlePublish = () => {
    if (!isComposerValid) return;

    const newPublishId = Math.random().toString(36).substring(2, 8).toUpperCase();
    const historyItem = {
      id: newPublishId,
      timestamp: new Date().toLocaleTimeString(),
      date: new Date().toLocaleDateString(),
      content: postContent,
      platforms: [...selectedPlatforms],
      mediaCount: mediaFiles.length
    };

    setHistory(prev => [historyItem, ...prev]);
    setSuccessMessage(`Post successfully published to: ${selectedPlatforms.join(', ')} (ID: PUB-${newPublishId})`);
    
    // Clear message after 4 seconds
    setTimeout(() => {
      setSuccessMessage('');
    }, 4000);

    // Simple success confetti
    confetti({
      particleCount: 80,
      spread: 50,
      origin: { y: 0.8 }
    });
  };

  const handleClear = () => {
    setPostContent('');
    mediaFiles.forEach(f => URL.revokeObjectURL(f.url));
    setMediaFiles([]);
    setSuccessMessage('');
  };

  useEffect(() => {
    return () => {
      mediaFiles.forEach(f => URL.revokeObjectURL(f.url));
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h1 style={{ color: '#2563eb' }}>Social Post Composer</h1>
          <span style={{
            backgroundColor: '#eff6ff',
            color: '#2563eb',
            fontSize: '0.75rem',
            padding: '3px 8px',
            borderRadius: '4px',
            border: '1px solid #bfdbfe',
            fontWeight: '600'
          }}>
            Student Lab Experiment 1.1.1
          </span>
        </div>
      </header>

      <main className="dashboard-layout">
        {/* Left Side: Post Composer */}
        <section className="card">
          <h2 style={{ fontSize: '1.1rem', marginBottom: '16px', color: '#0f172a' }}>Compose Post</h2>

          {/* Simple Platform Checkboxes */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ marginBottom: '6px', fontWeight: 'bold' }}>Target Platforms:</label>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              {[
                { id: 'twitter', name: 'Twitter/X' },
                { id: 'instagram', name: 'Instagram' },
                { id: 'facebook', name: 'Facebook' },
                { id: 'linkedin', name: 'LinkedIn' }
              ].map(platform => (
                <label key={platform.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 'normal', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(platform.id)}
                    onChange={() => handlePlatformToggle(platform.id)}
                  />
                  <span>{platform.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Text Input Area */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ marginBottom: '6px', fontWeight: 'bold' }}>Post Text:</label>
            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="Type your post text here... Use hashtags like #react and links like http://google.com"
            />
          </div>

          {/* Media Uploader */}
          <MediaUploader 
            mediaFiles={mediaFiles} 
            setMediaFiles={setMediaFiles} 
            maxFiles={10} 
          />

          {/* Action Buttons */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '16px',
            borderTop: '1px solid #e2e8f0',
            paddingTop: '16px'
          }}>
            <button onClick={handleClear} className="btn-secondary">
              Clear Form
            </button>

            <button
              onClick={handlePublish}
              disabled={!isComposerValid}
              className="btn-primary"
            >
              Publish Post
            </button>
          </div>

          {/* Success Banner */}
          {successMessage && (
            <div style={{
              marginTop: '16px',
              padding: '10px 14px',
              backgroundColor: '#d1fae5',
              border: '1px solid #a7f3d0',
              borderRadius: '6px',
              color: '#065f46',
              fontSize: '0.85rem',
              fontWeight: '500'
            }}>
              ✓ {successMessage}
            </div>
          )}
        </section>

        {/* Right Side: Validation & Previews */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Validation Box */}
          <div className="card">
            <ValidationStatus
              selectedPlatforms={selectedPlatforms}
              validationResults={validationResults}
            />
          </div>

          {/* Previews Box */}
          <div className="card">
            <SocialPreview
              postContent={postContent}
              mediaFiles={mediaFiles}
              selectedPlatforms={selectedPlatforms}
            />
          </div>
        </section>
      </main>

      {/* Simple History Log at the Bottom of Page */}
      {history.length > 0 && (
        <section style={{ maxWidth: '1200px', margin: '0 auto 40px auto', padding: '0 24px', width: '100%' }}>
          <div className="card">
            <h3 style={{ fontSize: '1rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '12px' }}>
              Publishing History Logs
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {history.map(item => (
                <div key={item.id} style={{
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  padding: '10px',
                  backgroundColor: '#f8fafc',
                  fontSize: '0.8rem'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#64748b', marginBottom: '4px' }}>
                    <span><strong>ID:</strong> PUB-{item.id}</span>
                    <span>{item.date} {item.timestamp}</span>
                  </div>
                  <p style={{ margin: '0 0 6px 0', color: '#1e293b' }}>{item.content}</p>
                  <div>
                    <span style={{ color: '#475569' }}><strong>Targeted:</strong> {item.platforms.join(', ')}</span>
                    {item.mediaCount > 0 && <span style={{ marginLeft: '12px', color: '#64748b' }}>📎 {item.mediaCount} attached files</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
