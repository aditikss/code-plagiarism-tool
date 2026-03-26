import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, GitCompare } from 'lucide-react';

const CodeViewer = ({ code, highlightLines = [], language = "python" }) => {
  const lines = code.split('\n');
  return (
    <div style={{ 
      background: '#1e1e1e', 
      borderRadius: '8px', 
      padding: '1rem 0',
      overflowX: 'auto',
      maxHeight: '600px',
      overflowY: 'auto',
      fontFamily: 'Consolas, Monaco, "Courier New", monospace',
      fontSize: '0.9rem',
      lineHeight: '1.5',
      boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.2)'
    }}>
      {lines.map((line, idx) => {
        const isHighlighted = highlightLines.includes(idx + 1);
        return (
          <div key={idx} style={{ 
            display: 'flex', 
            backgroundColor: isHighlighted ? 'rgba(239, 68, 68, 0.2)' : 'transparent',
            borderLeft: isHighlighted ? '3px solid var(--danger)' : '3px solid transparent',
            padding: '0 1rem'
          }}>
            <span style={{ 
              color: 'var(--text-muted)', 
              minWidth: '40px', 
              textAlign: 'right',
              marginRight: '1rem',
              userSelect: 'none'
            }}>
              {idx + 1}
            </span>
            <span style={{ color: '#d4d4d4', whiteSpace: 'pre' }}>
              {line || ' '}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const Compare = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const file1 = searchParams.get('f1') || 'main.py';
  const file2 = searchParams.get('f2') || 'app.py';

  // Mock code content
  const code1 = `def calculate_similarity(text1, text2):\n    vectorizer = TfidfVectorizer()\n    vectors = vectorizer.fit_transform([text1, text2])\n    return cosine_similarity(vectors[0:1], vectors[1:2])[0][0]\n\ndef process_file(filepath):\n    with open(filepath, 'r') as f:\n        return f.read()`;
  const code2 = `def get_similarity(t1, t2):\n    vec = TfidfVectorizer()\n    v = vec.fit_transform([t1, t2])\n    return cosine_similarity(v[0:1], v[1:2])[0][0]\n\ndef read_file(path):\n    with open(path, 'r') as file:\n        return file.read()`;

  return (
    <div className="compare-page">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => navigate('/results')}
          style={{ padding: '0.5rem 1rem', marginBottom: '1.5rem' }}
        >
          <ArrowLeft size={16} /> Back to Results
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <GitCompare size={28} color="var(--accent-color)" />
          <div>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Code Comparison</h1>
            <p className="page-subtitle">Detailed side-by-side analysis of matching logic blocks.</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {/* Left Pane */}
        <div style={{ flex: '1 1 min(45%, 500px)', display: 'flex', flexDirection: 'column' }}>
          <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '1rem', borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottom: 'none' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
              <span className="badge badge-danger">Source A</span> {file1}
            </h3>
          </div>
          <CodeViewer code={code1} highlightLines={[1,2,3,4]} />
        </div>

        {/* Right Pane */}
        <div style={{ flex: '1 1 min(45%, 500px)', display: 'flex', flexDirection: 'column' }}>
          <div className="glass-panel" style={{ padding: '1rem 1.5rem', marginBottom: '1rem', borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottom: 'none' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
              <span className="badge badge-warning">Source B</span> {file2}
            </h3>
          </div>
          <CodeViewer code={code2} highlightLines={[1,2,3,4]} />
        </div>
      </div>
    </div>
  );
};

export default Compare;
