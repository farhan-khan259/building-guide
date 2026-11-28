import React from "react";

export default function LoadingScreen() {
  return (
    <div className="loading-screen" aria-hidden="true">
      <div className="loader-seal">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" />
        </svg>
        <i className="bi bi-compass" />
      </div>
    </div>
  );
}
