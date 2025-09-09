export function logEvent(type, details) {
  let logs = JSON.parse(localStorage.getItem("logs")) || [];
  logs.push({ type, details, timestamp: new Date().toISOString() });
  localStorage.setItem("logs", JSON.stringify(logs));
}
