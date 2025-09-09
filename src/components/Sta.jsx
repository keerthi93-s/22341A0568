import React, { useState, useEffect } from "react";
import { getAllURLs } from "../utils/data";

export default function Sta() {
  const [urls, setUrls] = useState([]);

  useEffect(() => { setUrls(getAllURLs()); }, []);

  return (
    <div className="card">
      <div className="badge">Analytics</div>
      <h2 style={{marginTop:12}}>URL Statistics</h2>

      {urls.length === 0 ? (
        <p style={{color:"#cbd5e1"}}>No URLs shortened yet. Create one on the Shortener page.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Short URL</th>
                <th>Original URL</th>
                <th>Created</th>
                <th>Expires</th>
                <th>Clicks</th>
              </tr>
            </thead>
            <tbody>
              {urls.map((url, idx) => (
                <tr key={idx}>
                  <td className="short-url">
                    <a href={`/${url.code}`} target="_blank" rel="noreferrer">
                      {window.location.origin}/{url.code}
                    </a>
                  </td>
                  <td style={{maxWidth: 340, wordBreak: "break-word"}}>{url.longUrl}</td>
                  <td>{new Date(url.created).toLocaleString()}</td>
                  <td>{new Date(url.expiry).toLocaleString()}</td>
                  <td>{url.clicks.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="row-actions" style={{marginTop:16}}>
        <a className="link" href="/">⬅ Back to Shortener</a>
      </div>
    </div>
  );
}
