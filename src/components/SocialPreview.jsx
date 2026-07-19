import React from 'react';
import { Globe } from 'lucide-react';

export default function SocialPreview({ postContent, mediaFiles, selectedPlatforms }) {
  if (selectedPlatforms.length === 0) {
    return (
      <div style={{
        padding: '20px',
        textAlign: 'center',
        color: '#94a3b8',
        border: '1px dashed #cbd5e1',
        borderRadius: '6px',
        fontSize: '0.85rem'
      }}>
        Select a platform to view post previews.
      </div>
    );
  }

  // Format hashtags and links dynamically
  const formatPostText = (text, brandColor) => {
    if (!text.trim()) {
      return <span style={{ color: '#94a3b8', fontStyle: 'italic' }}>Post content preview will render here...</span>;
    }
    return text.split('\n').map((line, lineIdx) => {
      const words = line.split(/(\s+)/);
      const lineContent = words.map((word, wordIdx) => {
        if (word.startsWith('#')) {
          return <span key={wordIdx} style={{ color: brandColor, fontWeight: '600' }}>{word}</span>;
        }
        if (/^https?:\/\//i.test(word)) {
          return <span key={wordIdx} style={{ color: '#2563eb', textDecoration: 'underline', wordBreak: 'break-all' }}>{word}</span>;
        }
        return word;
      });
      return <div key={lineIdx} style={{ minHeight: '1.2em' }}>{lineContent}</div>;
    });
  };

  const renderMedia = (files) => {
    if (files.length === 0) return null;
    return (
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        marginTop: '10px'
      }}>
        {files.map((file) => (
          <div key={file.id} style={{
            width: '60px',
            height: '60px',
            borderRadius: '4px',
            overflow: 'hidden',
            border: '1px solid #cbd5e1'
          }}>
            {file.type === 'image' ? (
              <img src={file.url} alt="attached" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <video src={file.url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: '0 0 4px 0' }}>
        Live Feed Previews
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {selectedPlatforms.map((platform) => {
          if (platform === 'twitter') {
            return (
              <div key="twitter" style={{
                padding: '12px',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 'bold' }}>Student User</span>
                  <span style={{ color: '#64748b' }}>@student</span>
                  <span style={{ color: '#94a3b8' }}>· Twitter/X Preview</span>
                </div>
                <div style={{ color: '#334155', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                  {formatPostText(postContent, 'var(--twitter-blue)')}
                </div>
                {renderMedia(mediaFiles)}
              </div>
            );
          }

          if (platform === 'instagram') {
            return (
              <div key="instagram" style={{
                padding: '12px',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 'bold' }}>student_user</span>
                  <span style={{ color: '#e1306c' }}>· Instagram Preview</span>
                </div>
                {mediaFiles.length === 0 && (
                  <div style={{ color: '#ef4444', fontSize: '0.75rem', marginBottom: '6px', fontWeight: '500' }}>
                    ⚠️ Media attachment is required for Instagram.
                  </div>
                )}
                <div style={{ color: '#334155', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                  {formatPostText(postContent, 'var(--instagram-pink)')}
                </div>
                {renderMedia(mediaFiles)}
              </div>
            );
          }

          if (platform === 'facebook') {
            return (
              <div key="facebook" style={{
                padding: '12px',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 'bold' }}>Student User</span>
                  <span style={{ color: '#64748b', display: 'flex', alignItems: 'center', gap: '2px' }}>
                    · Facebook Preview <Globe size={11} />
                  </span>
                </div>
                <div style={{ color: '#334155', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                  {formatPostText(postContent, 'var(--facebook-blue)')}
                </div>
                {renderMedia(mediaFiles)}
              </div>
            );
          }

          if (platform === 'linkedin') {
            return (
              <div key="linkedin" style={{
                padding: '12px',
                borderRadius: '6px',
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                fontSize: '0.85rem'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 'bold' }}>Student User</span>
                  <span style={{ color: '#64748b' }}>· LinkedIn Preview</span>
                </div>
                <div style={{ color: '#334155', whiteSpace: 'pre-wrap', lineHeight: '1.4' }}>
                  {formatPostText(postContent, 'var(--linkedin-blue)')}
                </div>
                {renderMedia(mediaFiles)}
              </div>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
