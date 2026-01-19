import React from "react";
import "./RepoList.css";

export default function RepoList({ repos }) {
  return (
    <div className="repo-section">
      <h2>Repositories</h2>

      <div className="repo-grid">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="repo-card"
          >
            <h3>{repo.name}</h3>
            <p>{repo.description || "No description"}</p>
            <span>⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
