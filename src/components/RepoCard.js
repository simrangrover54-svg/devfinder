export default function RepoCard({ repo }) {
  return (
    <div className="repo-card">
      <h3>{repo.name}</h3>
      <p>{repo.language || "Unknown Language"}</p>
      <p>⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}</p>
      <a href={repo.html_url} target="_blank" rel="noreferrer">View Repo</a>
    </div>
  );
}


