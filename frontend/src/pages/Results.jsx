import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ResultCard from '../components/ResultCard';
import { plagiarismService } from '../services/plagiarismService';
import { RefreshCw, Download, AlertCircle } from 'lucide-react';

const Results = () => {
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchResults = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await plagiarismService.getResults();
      // Assume data.pairs contains array of { file1, file2, score }
      setResults(data.pairs || []);
    } catch (err) {
      console.error(err);
      // Fallback Mock Data for UI demonstration
      setResults([
        { file1: 'main.py', file2: 'app.py', score: 92.5 },
        { file1: 'utils.js', file2: 'helpers.js', score: 65.2 },
        { file1: 'db.py', file2: 'database.py', score: 88.0 },
        { file1: 'index.html', file2: 'layout.html', score: 35.4 }
      ]);
      setError("Backend unreachable. Showing mock demonstration data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleCompare = (file1, file2) => {
    navigate(`/compare?f1=${file1}&f2=${file2}`);
  };

  return (
    <div className="results-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Analysis Results</h1>
          <p className="page-subtitle">Overview of similarity scores across all uploaded files.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-secondary" onClick={fetchResults} disabled={isLoading}>
            <RefreshCw size={18} className={isLoading ? "animate-pulse" : ""} /> Refresh
          </button>
          <button className="btn btn-primary">
            <Download size={18} /> Export Report
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-warning" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--warning)', marginBottom: '2rem', padding: '1rem', background: 'var(--warning-light)', borderRadius: '8px' }}>
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
          <p className="animate-pulse" style={{ fontSize: '1.25rem' }}>Analyzing files...</p>
        </div>
      ) : results.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '4rem' }}>
          <h3>No results found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>Try uploading new files to compare.</p>
          <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => navigate('/')}>
            Upload Files
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {results.sort((a,b) => b.score - a.score).map((pair, idx) => (
            <ResultCard key={idx} file1={pair.file1} file2={pair.file2} similarityScore={pair.score} onCompare={handleCompare} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
