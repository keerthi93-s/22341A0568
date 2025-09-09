import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import URLShortener from "./components/URLShortener";
import Sta from "./components/Sta.jsx";
import RedirectPage from "./components/RedirectPage";
import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="topbar">
        <div className="topbar-inner">
          <div className="brand">URL Shortener</div>
          <NavLink className={({isActive}) => "navlink" + (isActive ? " active" : "")} to="/">Shortener</NavLink>
          <NavLink className={({isActive}) => "navlink" + (isActive ? " active" : "")} to="/stats">Statistics</NavLink>
        </div>
      </div>

      <div className="container">
        <h1>Create short links with expiry & analytics</h1>
        <Routes>
          <Route path="/" element={<URLShortener />} />
          <Route path="/stats" element={<Sta />} />
          <Route path="/:code" element={<RedirectPage />} />
        </Routes>
      </div>
    </Router>
  );
}
