import React, { useState, useRef } from 'react';
import { UploadCloud, X, FileCode } from 'lucide-react';

const FileUpload = ({ onFilesSelected, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const inputRef = useRef(null);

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
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (files) => {
    const newFiles = [...selectedFiles, ...files];
    setSelectedFiles(newFiles);
    if (onFilesSelected) onFilesSelected(newFiles);
  };

  const removeFile = (indexToRemove) => {
    const newFiles = selectedFiles.filter((_, index) => index !== indexToRemove);
    setSelectedFiles(newFiles);
    if (onFilesSelected) onFilesSelected(newFiles);
  };

  const onButtonClick = () => {
    inputRef.current.click();
  };

  return (
    <div className="file-upload-container" style={{ margin: '2rem 0' }}>
      <div 
        className={`upload-dropzone ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${dragActive ? 'var(--accent-color)' : 'var(--border-highlight)'}`,
          borderRadius: '16px',
          padding: '3rem 2rem',
          textAlign: 'center',
          backgroundColor: dragActive ? 'var(--accent-light)' : 'rgba(30, 41, 59, 0.4)',
          transition: 'all 0.3s ease',
          cursor: 'pointer'
        }}
        onClick={onButtonClick}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          onChange={handleChange}
          style={{ display: 'none' }}
        />
        <UploadCloud size={48} color={dragActive ? "var(--accent-color)" : "var(--text-secondary)"} style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
          Drag & Drop your code files here
        </h3>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          or click to browse from your computer (Supports Python, JS, Java, C++, etc.)
        </p>
        <button 
          className="btn btn-primary"
          disabled={isLoading}
          onClick={(e) => { e.stopPropagation(); onButtonClick(); }}
        >
          Select Files
        </button>
      </div>

      {selectedFiles.length > 0 && (
        <div className="selected-files" style={{ marginTop: '2rem' }}>
          <h4 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Selected Files ({selectedFiles.length})
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            {selectedFiles.map((file, index) => (
              <div 
                key={index} 
                className="glass-panel"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '0.75rem 1rem',
                  borderRadius: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
                  <FileCode size={20} color="var(--accent-color)" />
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontSize: '0.9rem' }}>
                    {file.name}
                  </span>
                </div>
                <button 
                  onClick={() => removeFile(index)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                  title="Remove"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
