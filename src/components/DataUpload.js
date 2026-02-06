import React, { useState } from 'react';

export default function DataUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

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
    setResults(null);

    try {
      const res = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || `Upload failed: ${res.status}`);
      }

      const data = await res.json();
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>CSV Data Analysis</h2>
      
      <form onSubmit={handleUpload} style={{ marginBottom: '20px' }}>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          disabled={loading}
          style={{ marginRight: '10px' }}
        />
        <button type="submit" disabled={loading || !file}>
          {loading ? 'Analyzing...' : 'Upload & Analyze'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {results && (
        <div style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '5px' }}>
          <h3>Analysis Results</h3>
          
          <div>
            <p><strong>Total Rows:</strong> {results.total_rows}</p>
            <p><strong>Columns:</strong> {results.columns.join(', ')}</p>
            <p><strong>Numeric Columns:</strong> {results.numeric_columns.join(', ')}</p>
          </div>

          <h4>Clustering Results (K-Means, k=3)</h4>
          <p><strong>Inertia:</strong> {results.clusters.inertia.toFixed(2)}</p>
          <p><strong>Cluster Distribution:</strong></p>
          <ul>
            {Object.entries(results.clusters.distribution).map(([cluster, count]) => (
              <li key={cluster}>Cluster {cluster}: {count} records</li>
            ))}
          </ul>

          <h4>Data Preview (first 10 rows)</h4>
          <div style={{ overflowX: 'auto', marginTop: '10px' }}>
            <table style={{
              borderCollapse: 'collapse',
              width: '100%',
              fontSize: '12px'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f0f0f0' }}>
                  {results.columns.map(col => (
                    <th key={col} style={{ border: '1px solid #ddd', padding: '5px' }}>
                      {col}
                    </th>
                  ))}
                  <th style={{ border: '1px solid #ddd', padding: '5px' }}>Cluster</th>
                </tr>
              </thead>
              <tbody>
                {results.data_preview.map((row, idx) => (
                  <tr key={idx}>
                    {results.columns.map(col => (
                      <td key={col} style={{ border: '1px solid #ddd', padding: '5px' }}>
                        {row[col] !== null && row[col] !== undefined ? String(row[col]).substring(0, 15) : '-'}
                      </td>
                    ))}
                    <td style={{ border: '1px solid #ddd', padding: '5px', fontWeight: 'bold' }}>
                      {row.cluster}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
