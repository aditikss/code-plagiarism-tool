import React from 'react';

const HeatmapComponent = ({ files, matrix }) => {
  // Simple custom CSS Heatmap implementation
  const getColorForScore = (score) => {
    if (score === 100) return 'rgba(51, 65, 85, 1)'; // diagonal
    if (score >= 80) return 'rgba(239, 68, 68, 0.9)'; // HIGH DANGER
    if (score >= 60) return 'rgba(239, 68, 68, 0.6)'; // MILD DANGER
    if (score >= 40) return 'rgba(245, 158, 11, 0.8)'; // WARNING
    if (score >= 20) return 'rgba(245, 158, 11, 0.4)';
    return 'rgba(16, 185, 129, 0.2)'; // SAFE
  };

  return (
    <div style={{ overflowX: 'auto', padding: '1rem 0' }}>
      <div style={{ display: 'inline-block', minWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr>
              <th style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}></th>
              {files.map((file, i) => (
                <th key={i} style={{ 
                  padding: '1rem', 
                  borderBottom: '1px solid var(--border-color)',
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  textAlign: 'right',
                  color: 'var(--text-secondary)',
                  fontWeight: '500'
                }}>
                  {file}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {files.map((rowFile, i) => (
              <tr key={i}>
                <td style={{ 
                  padding: '1rem', 
                  borderRight: '1px solid var(--border-color)', 
                  fontWeight: '500',
                  color: 'var(--text-secondary)',
                  textAlign: 'right'
                }}>
                  {rowFile}
                </td>
                {matrix[i].map((score, j) => (
                  <td key={j} style={{
                    padding: '1rem',
                    textAlign: 'center',
                    background: getColorForScore(score),
                    border: '1px solid rgba(255,255,255,0.05)',
                    color: score > 60 && score !== 100 ? 'white' : 'inherit',
                    fontWeight: score > 60 ? '700' : '400',
                    transition: 'transform 0.2s',
                    cursor: 'crosshair'
                  }} title={`${rowFile} vs ${files[j]}: ${score}%`}>
                    {score === 100 ? '-' : Math.round(score)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Visualization = () => {
  const files = ['main.py', 'app.py', 'utils.py', 'helpers.py', 'database.py'];
  const matrix = [
    [100, 92.5, 15.2, 10.1,  5.5],
    [92.5, 100, 18.0, 12.3,  8.0],
    [15.2, 18.0, 100, 88.5, 22.1],
    [10.1, 12.3, 88.5, 100, 15.0],
    [5.5,   8.0,  22.1, 15.0, 100]
  ];

  return (
    <div className="visualization-page">
      <div className="page-header" style={{ marginBottom: '3rem' }}>
        <h1 className="page-title">Similarity Map</h1>
        <p className="page-subtitle">Cross-reference matrix showing similarity distribution across the entire workspace.</p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <HeatmapComponent files={files} matrix={matrix} />
      </div>

      <div className="legend" style={{ display: 'flex', gap: '2rem', marginTop: '2rem', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '20px', background: 'rgba(239, 68, 68, 0.9)', borderRadius: '4px' }}></div>
          <span style={{ color: 'var(--text-secondary)' }}>High Risk (&gt;80%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '20px', background: 'rgba(245, 158, 11, 0.8)', borderRadius: '4px' }}></div>
          <span style={{ color: 'var(--text-secondary)' }}>Medium Risk (40-80%)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '20px', height: '20px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '4px' }}></div>
          <span style={{ color: 'var(--text-secondary)' }}>Safe (&lt;40%)</span>
        </div>
      </div>
    </div>
  );
};

export default Visualization;
