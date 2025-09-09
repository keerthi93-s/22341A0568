import React, { useState } from "react";
import { saveURL } from "../utils/data";
import { logEvent } from "../utils/logger";

export default function URLShortener() {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [expiry, setExpiry] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!longUrl.startsWith("http://") && !longUrl.startsWith("https://")) {
      setMessage({ type: "error", text: "URL must start with http:// or https://" });
      return;
    }

    const result = saveURL(longUrl, customCode, expiry);

    if (result.success) {
      setMessage({
        type: "success",
        text: `Short URL created: ${window.location.origin}/${result.code}`,
      });
      logEvent("URL_CREATED", result);
    } else {
      setMessage({ type: "error", text: result.error });
    }

    setLongUrl("");
    setCustomCode("");
    setExpiry("");
  };

  return (
    <div className="card">
      <div className="badge">Frontend Only • Client-Side</div>
      <h2 style={{marginTop:12}}>Shorten your URL</h2>

      <form onSubmit={handleSubmit} style={{marginTop: 12}}>
        <div className="form-grid">
          <div>
            <div className="label">Original URL</div>
            <input
              className="input"
              type="text"
              placeholder="https://example.com/some/very/long/link?utm=source"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              required
            />
          </div>

          <div>
            <div className="label">Validity (minutes) • Default 30</div>
            <input
              className="input"
              type="number"
              min="1"
              max="10080"
              placeholder="30"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
            />
          </div>

          <div>
            <div className="label">Custom Shortcode (optional)</div>
            <input
              className="input"
              type="text"
              placeholder="e.g. afford23"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
            />
          </div>
        </div>

        <div className="row-actions">
          <a className="link" href="/stats">📊 View statistics</a>
          <button className="button" type="submit">Create Short Link</button>
        </div>
      </form>

      {message.text && (
        <div className={`alert ${message.type === "success" ? "success" : "error"}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}
