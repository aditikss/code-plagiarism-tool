import React from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const ResultCard = ({ file1, file2, similarityScore, onCompare }) => {
  // Determine threat level based on score
  let threatLevel = 'safe';
  let ThreatIcon = CheckCircle;
  let colorVar = 'var(--success)';
  let bgVar = 'var(--success-light)';
  
  if (similarityScore > 80) {
    threatLevel = 'critical';
    ThreatIcon = AlertTriangle;
    colorVar = 'var(--danger)';
    bgVar = 'var(--danger-light)';
  } else if (similarityScore > 40) {
    threatLevel = 'warning';
    ThreatIcon = Info;
    colorVar = 'var(--warning)';
    bgVar = 'var(--warning-light)';
  }

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            Match Found
            <span className={`badge badge-${threatLevel === 'critical' ? 'danger' : threatLevel === 'warning' ? 'warning' : 'success'}`}>
              {threatLevel}
            </span>
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Comparing {file1} & {file2}</p>
        </div>
        
        <div style={{ 
          background: bgVar, 
          color: colorVar, 
          padding: '0.5rem 1rem', 
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: '700',
          fontSize: '1.25rem'
        }}>
          <ThreatIcon size={20} />
          {similarityScore.toFixed(1)}%
        </div>
      </div>
      
      <div style={{ flex: 1, marginTop: '1rem' }}>
        <div style={{ width: '100%', height: '8px', background: 'var(--bg-tertiary)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ width: `${similarityScore}%`, height: '100%', background: colorVar, transition: 'width 1s ease-out' }}></div>
        </div>
      </div>
      
      <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => onCompare(file1, file2)}
          style={{ width: '100%' }}
        >
          View Detailed Comparison
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
