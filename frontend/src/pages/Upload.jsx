import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import { plagiarismService } from '../services/plagiarismService';
import { ShieldAlert, AlertCircle, CheckCircle2 } from 'lucide-react';

const Upload = () => {
  const [files, setFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (files.length < 2) {
      setError("Please select at least 2 files to compare.");
      return;
    }
    
    setIsUploading(true);
    setError(null);
    
    try {
      await plagiarismService.uploadFiles(files);
      navigate('/results');
    } catch (err) {
      console.error(err);
      setError("Failed to upload files. Please ensure the backend is running and try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="page-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="page-title">Detect Code Plagiarism</h1>
        <p className="page-subtitle">Upload multiple source code files to analyze similarities using TF-IDF logic.</p>
      </div>
      
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <FileUpload onFilesSelected={setFiles} isLoading={isUploading} />
        
        {error && (
          <div className="alert alert-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', marginTop: '1rem', padding: '1rem', background: 'var(--danger-light)', borderRadius: '8px' }}>
            <AlertCircle size={20} />
            {error}
          </div>
        )}
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
          <button 
            className="btn btn-primary" 
            onClick={handleUpload}
            disabled={isUploading || files.length < 2}
            style={{ padding: '0.75rem 2rem', fontSize: '1.05rem', boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.39)', backgroundColor: 'var(--success)' }}
          >
            {isUploading ? (
              <span className="animate-pulse">Analyzing...</span>
            ) : (
              <>
                <ShieldAlert size={20} /> Scan for Plagiarism
              </>
            )}
          </button>
        </div>
      </div>
      
      <div className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '4rem', maxWidth: '1000px', margin: '4rem auto 0' }}>
        <div className="glass-panel" style={{ textAlign: 'center', transition: 'transform 0.3s', cursor: 'default' }}>
          <CheckCircle2 size={32} color="var(--success)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>TF-IDF Engine</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Analyzes semantic similarities preventing logic-based copying.</p>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', transition: 'transform 0.3s', cursor: 'default' }}>
          <CheckCircle2 size={32} color="var(--accent-color)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Multi-file Support</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Upload bulk files and get a complete similarity matrix heatmap.</p>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center', transition: 'transform 0.3s', cursor: 'default' }}>
          <CheckCircle2 size={32} color="var(--warning)" style={{ marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Side-by-side Diff</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Highlights exact block matches between any suspected pairs.</p>
        </div>
      </div>
    </div>
  );
};

export default Upload;
