import React, { useState } from 'react';

export default function PlotDisplay() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [plotHtml, setPlotHtml] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError(null);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a CSV file');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);
    setPlotHtml(null);

    try {
      const res = await fetch('http://localhost:5000/Time-series-forcasting', {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        throw new Error(`Upload failed: ${res.status}`);
      }

      const html = await res.text();
      setPlotHtml(html);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h2>Time Series Forecast</h2>
      
      <form onSubmit={handleUpload}>
        <input 
          type="file" 
          accept=".csv" 
          onChange={handleFileChange}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Generate Plot'}
        </button>
      </form>

      {error && <p style={{ color: 'salmon' }}>Error: {error}</p>}
      
      {plotHtml && (
        <div 
          dangerouslySetInnerHTML={{ __html: plotHtml }}
          style={{ marginTop: '30px' }}
        />
      )}
    </div>
  );
}
