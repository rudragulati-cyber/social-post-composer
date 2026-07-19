import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function ValidationStatus({ selectedPlatforms, validationResults }) {
  if (selectedPlatforms.length === 0) {
    return (
      <div style={{
        padding: '16px',
        textAlign: 'center',
        color: '#94a3b8',
        border: '1px dashed #cbd5e1',
        borderRadius: '6px',
        fontSize: '0.85rem'
      }}>
        No platforms selected. Select a platform to view rules.
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: '700', margin: '0 0 4px 0' }}>
        Platform Rules & Validation
      </h3>
      {selectedPlatforms.map((platform) => {
        const result = validationResults[platform];
        if (!result) return null;

        const { charCount, maxChars, errors, warnings, valid } = result;
        const percentage = Math.min((charCount / maxChars) * 100, 100);

        let progressColor = '#10b981'; // Green
        if (charCount > maxChars) {
          progressColor = '#ef4444'; // Red
        } else if (charCount > maxChars * 0.85) {
          progressColor = '#f59e0b'; // Amber
        }

        const platformLabels = {
          twitter: { name: 'Twitter / X', color: '#1d9bf0', bg: '#eff6ff' },
          instagram: { name: 'Instagram', color: '#e1306c', bg: '#fdf2f8' },
          facebook: { name: 'Facebook', color: '#1877f2', bg: '#f0f9ff' },
          linkedin: { name: 'LinkedIn', color: '#0a66c2', bg: '#f0f7ff' }
        };

        const platformInfo = platformLabels[platform];

        return (
          <div key={platform} style={{
            padding: '12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            backgroundColor: platformInfo.bg,
            borderLeft: `4px solid ${valid ? '#10b981' : '#ef4444'}`
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontWeight: '700', fontSize: '0.85rem', color: platformInfo.color }}>
                {platformInfo.name}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                {valid ? (
                  <span style={{ color: '#16a34a', fontSize: '0.75rem', fontWeight: '600' }}>✓ Valid</span>
                ) : (
                  <span style={{ color: '#dc2626', fontSize: '0.75rem', fontWeight: '600' }}>✗ Exceeded</span>
                )}
              </div>
            </div>

            {/* Character progress */}
            <div style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '2px' }}>
                <span>Character Limit</span>
                <span style={{ color: charCount > maxChars ? '#ef4444' : 'inherit', fontWeight: charCount > maxChars ? '700' : 'normal' }}>
                  {charCount} / {maxChars}
                </span>
              </div>
              <div style={{ height: '4px', backgroundColor: '#e2e8f0', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  width: `${percentage}%`,
                  backgroundColor: progressColor,
                  borderRadius: '2px',
                  transition: 'width 0.2s ease'
                }} />
              </div>
            </div>

            {/* Errors and Warnings */}
            {(errors.length > 0 || warnings.length > 0) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
                {errors.map((err, idx) => (
                  <div key={`err-${idx}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '4px', fontSize: '0.75rem', color: '#991b1b' }}>
                    <AlertCircle size={10} style={{ marginTop: '2px', flexShrink: 0, color: '#ef4444' }} />
                    <span>{err}</span>
                  </div>
                ))}
                {warnings.map((warn, idx) => (
                  <div key={`warn-${idx}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '4px', fontSize: '0.75rem', color: '#92400e' }}>
                    <AlertTriangle size={10} style={{ marginTop: '2px', flexShrink: 0, color: '#f59e0b' }} />
                    <span>{warn}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
