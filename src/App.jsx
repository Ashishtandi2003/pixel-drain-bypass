import { useState } from "react";

export default function App() {
  const [inputLink, setInputLink] = useState("");
  const [outputLink, setOutputLink] = useState("");
  const [copied, setCopied] = useState(false);

  const alterLink = () => {
    if (!inputLink) return;

    try {
      const url = new URL(inputLink);
      const parts = url.pathname.split("/").filter(Boolean);
      const fileId = parts[parts.length - 1];

      if (!fileId) return;

      const newLink = `https://cdn.pixeldrain.eu.cc/${fileId}`;
      setOutputLink(newLink);
      setCopied(false);
    } catch {}
  };

  const copyLink = () => {
    navigator.clipboard.writeText(outputLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">🔗 Link Alter Tool</h1>

        <input
          type="text"
          placeholder="Paste your Pixeldrain link..."
          value={inputLink}
          onChange={(e) => setInputLink(e.target.value)}
          className="input"
        />

        <button onClick={alterLink} className="primary-btn">
          Generate Link
        </button>

        {outputLink && (
          <div className="result">
            <p className="label">New Link</p>

            <input value={outputLink} readOnly className="input" />

            <button
              onClick={copyLink}
              className={`primary-btn ${copied ? "success" : ""}`}
            >
              {copied ? "✅ Copied!" : "📋 Copy Link"}
            </button>
          </div>
        )}
      </div>

      {/* CSS */}
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        body {
          margin: 0;
        }

        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: linear-gradient(135deg, #667eea, #764ba2);
        }

        .card {
          width: 100%;
          max-width: 420px;
          background: rgba(255, 255, 255, 0.95);
          padding: 25px;
          border-radius: 18px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.2);
          backdrop-filter: blur(10px);
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
          font-size: 22px;
          font-weight: 600;
          color: #333;
        }

        .input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 10px;
          border: 1px solid #ddd;
          font-size: 14px;
          outline: none;
          transition: 0.2s;
        }

        .input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 2px rgba(102,126,234,0.2);
        }

        .primary-btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #667eea, #5a67d8);
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: 0.2s;
        }

        .primary-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .primary-btn.success {
          background: #22c55e;
        }

        .result {
          margin-top: 20px;
        }

        .label {
          font-size: 13px;
          color: #666;
          margin-bottom: 5px;
        }

        /* 📱 Mobile Optimization */
        @media (max-width: 480px) {
          .card {
            padding: 20px;
          }

          .title {
            font-size: 18px;
          }

          .input {
            font-size: 13px;
            padding: 10px;
          }

          .primary-btn {
            font-size: 13px;
            padding: 10px;
          }
        }
      `}</style>
    </div>
  );
}