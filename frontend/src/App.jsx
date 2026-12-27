
import { useState } from "react";
import {
  Play,
  Download,
  Copy,
  FileText,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Link as LinkIcon,
  Captions,
} from "lucide-react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const getTranscript = async () => {
    setError("");
    setMessage("");
    setTranscript("");

    if (!url.trim()) {
      setError("Please enter a YouTube video URL.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/transcript",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Transcript unavailable."
        );
      }

      setTranscript(data.transcript);
      setMessage("Transcript fetched successfully!");
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the server. Please check your backend."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const downloadTranscript = () => {
    const blob = new Blob([transcript], {
      type: "text/plain;charset=utf-8",
    });

    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "youtube-transcript.txt";
    link.click();

    URL.revokeObjectURL(downloadUrl);
  };

  const copyTranscript = async () => {
    try {
      await navigator.clipboard.writeText(transcript);
      setMessage("Transcript copied!");
    } catch {
      setError("Unable to copy transcript.");
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <Captions size={24} />
          </div>
          <span>Transcript<span className="brand-highlight">Flow</span></span>
        </div>
        <span className="nav-label">Free YouTube Transcript Tool</span>
      </header>

      <main className="main">
        <section className="hero">
          <div className="hero-badge">
            <Play size={15} />
            YOUTUBE TRANSCRIPT DOWNLOADER
          </div>

          <h1>
            Get your video
            <br />
            <span>transcript instantly.</span>
          </h1>

          <p className="subtitle">
            Paste a YouTube link, extract its available captions,
            preview the transcript and download it as a text file.
          </p>

          <div className="input-card">
            <label htmlFor="video-url">YouTube Video URL</label>

            <div className="url-input">
              <LinkIcon size={19} />
              <input
                id="video-url"
                type="url"
                placeholder="Paste your YouTube video link here..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) getTranscript();
                }}
              />
            </div>

            <button
              className="extract-btn"
              onClick={getTranscript}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="spin" size={19} />
                  Extracting Transcript...
                </>
              ) : (
                <>
                  <FileText size={19} />
                  Get Transcript
                </>
              )}
            </button>

            {error && (
              <div className="status error">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            {message && (
              <div className="status success">
                <CheckCircle2 size={18} />
                {message}
              </div>
            )}
          </div>
        </section>

        {transcript && (
          <section className="result-card">
            <div className="result-header">
              <div>
                <div className="result-title">
                  <FileText size={20} />
                  Transcript Preview
                </div>
                <p>{transcript.length.toLocaleString()} characters</p>
              </div>

              <div className="actions">
                <button className="secondary-btn" onClick={copyTranscript}>
                  <Copy size={17} />
                  Copy
                </button>

                <button className="download-btn" onClick={downloadTranscript}>
                  <Download size={17} />
                  Download TXT
                </button>
              </div>
            </div>

            <div className="transcript-content">
              {transcript}
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>TranscriptFlow · Simple YouTube transcript extraction</p>
        <p>Transcript availability depends on YouTube caption access.</p>
      </footer>
    </div>
  );
}

export default App;