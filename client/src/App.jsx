import { useState } from 'react';

function App() {
  const [url, setUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError('Please enter a web page URL.');
      setSummary('');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: trimmedUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Could not summarize that page.');
        return;
      }

      setSummary(data.summary);
    } catch {
      setError('Could not connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <h1>Page Summarizer</h1>
          <p className="subtitle">
            Paste any article or web page link to get a short summary.
          </p>
        </header>

        <form className="url-form" onSubmit={handleSubmit} noValidate>
          <input
            type="url"
            className="url-input"
            placeholder="https://example.com/article"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            disabled={loading}
            aria-label="Web page URL"
          />
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Loading...' : 'Summarize'}
          </button>
        </form>

        {error && (
          <div className="error-box" role="alert">
            {error}
          </div>
        )}

        {summary && (
          <section className="summary-card" aria-live="polite">
            <h2>Summary</h2>
            <p>{summary}</p>
          </section>
        )}
      </div>
    </main>
  );
}

export default App;
