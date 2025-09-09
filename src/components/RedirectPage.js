import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { getURLByCode, addClick } from "../utils/data";
import { logEvent } from "../utils/logger";

export default function RedirectPage() {
  const { code } = useParams();

  useEffect(() => {
    const url = getURLByCode(code);
    if (url) {
      addClick(code);
      logEvent("URL_CLICKED", { code, timestamp: new Date().toISOString() });
      window.location.href = url.longUrl;
    } else {
      logEvent("URL_EXPIRED_OR_INVALID", { code });
      alert("❌ Invalid or expired link");
      window.location.href = "/";
    }
  }, [code]);

  return <p>Redirecting...</p>;
}
