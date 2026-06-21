import { useState } from 'react';
import './App.css';

function App() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [copied, setCopied] = useState(false);

  const formatJSON = () => {
    setError('');
    setOutput('');
    setIsValid(true);

    if (!input.trim()) {
      setError('Please enter JSON to format');
      setIsValid(false);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutput(formatted);
      setIsValid(true);
    } catch (e) {
      setError((e as Error).message);
      setIsValid(false);
      setOutput('');
    }
  };

  const minifyJSON = () => {
    setError('');
    if (!input.trim()) {
      setError('Please enter JSON to minify');
      setIsValid(false);
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setIsValid(true);
    } catch (e) {
      setError((e as Error).message);
      setIsValid(false);
      setOutput('');
    }
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setError('');
    setIsValid(true);
  };

  const copyOutput = () => {
      if (output) {
          navigator.clipboard.writeText(output);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
      }
  };

  return (
    <div className="container">
      <h1>JSON Formatter</h1>
      <p className="subtitle">Format, validate, and minify JSON</p>

      <div className="input-section">
        <textarea
          className={`input-area ${!isValid ? 'error' : ''}`}
          placeholder="Paste your JSON here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={10}
        />
      </div>

      <div className="button-group">
        <button onClick={formatJSON}>Format</button>
        <button onClick={minifyJSON}>Minify</button>
        <button onClick={clearAll}>Clear</button>
        <button onClick={copyOutput} disabled={!output}>
          Copy
        </button>
      </div>

      {error && <div className="error-message">❌ {error}</div>}

      {output && (
        <div className="output-section">
          <pre className="output-area">{output}</pre>
        </div>
      )}
        {copied && <div className="toast">✅ Copied!</div>}

      <div className="footer">
        <button className="hero-btn">
          <a href="https://digitalheroesco.com" target="_blank" rel="noopener noreferrer">
            Built for Digital Heroes
          </a>
        </button>
        <p className="credit">Anant Kumar Dhankhar | anantkumardhankhar@gmail.com</p>
      </div>
    </div>
  );
}

export default App;
